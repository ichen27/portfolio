"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, List, BookOpen } from "lucide-react";

type Turn = { from: number; to: number };
const formatPage = (n: number) => String(n + 1).padStart(2, "0");

export default function Reader({ pages, titles }: { pages: ReactNode[]; titles: string[] }) {
  const [single, setSingle] = useState(false);
  const [current, setCurrent] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const book = useRef<HTMLDivElement>(null);
  const step = single ? 1 : 2;
  const last = pages.length - step;

  // Keep the address on a physical page so rotating a phone preserves the reader's place.
  useLayoutEffect(() => {
    const narrow = matchMedia("(max-width: 760px)");
    function sync() {
      const index = Number(location.hash.match(/^#page-(\d+)$/)?.[1]) - 1;
      const page = index >= 0 && index < pages.length ? index : 0;
      setTurn(null);
      setSingle(narrow.matches);
      setCurrent(narrow.matches ? page : page - page % 2);
    }
    sync();
    narrow.addEventListener("change", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      narrow.removeEventListener("change", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [pages.length]);

  const go = useCallback((page: number) => {
    const next = single ? page : page - page % 2;
    if (turn || next === current || page < 0 || next > last) return;
    if (book.current?.contains(document.activeElement)) book.current.focus({ preventScroll: true });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTurn({from: current, to: next});
    setCurrent(next);
    history.pushState(history.state, "", "#page-" + (page + 1));
  }, [current, last, single, turn]);

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const targets: Record<string, number> = {
        ArrowRight: current + step, ArrowLeft: current - step, Home: 0, End: last,
      };
      if (Object.hasOwn(targets, event.key)) {
        event.preventDefault();
        go(targets[event.key]);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [current, go, last, step]);

  // The two faces of a turning sheet share a hinge. Only the underlying pages stay flat.
  useLayoutEffect(() => {
    if (!turn || !book.current) return;
    const forward = turn.to > turn.from;
    const moves: [number, number, number][] = single
      ? [forward ? [turn.from, 0, -99] : [turn.to, -99, 0]]
      : forward
        ? [[turn.from + 1, 0, -180], [turn.to, 180, 0]]
        : [[turn.from, 0, 180], [turn.to + 1, -180, 0]];
    const animations = moves.map(([i, start, end]) => {
      const sheet = book.current!.children[i] as HTMLElement;
      sheet.style.zIndex = "3";
      return sheet.animate([start, (start + end) / 2, end].map((angle, j) => ({
        transform: "rotateY(" + angle + "deg)",
        filter: j === 1 ? "brightness(0.82)" : "brightness(1)",
        boxShadow: j === 1 ? "0 12px 32px #160f0844" : "0 0 0 transparent",
      })), {duration: single ? 410 : 680, easing:"cubic-bezier(.45,.05,.22,1)", fill:"both"});
    });
    Promise.all(animations.map(a => a.finished)).then(() => setTurn(null), () => {});
    const sheets = book.current.children;
    return () => {
      animations.forEach(a => a.cancel());
      moves.forEach(([i]) => (sheets[i] as HTMLElement).style.removeProperty("z-index"));
    };
  }, [turn, single]);

  const range = formatPage(current) + (single ? "" : " – " + formatPage(current + 1));
  const chapter = titles[Math.floor(current / 2)];
  return (
    <main className="reader" id="main" tabIndex={-1}>
      <noscript>Page turning needs JavaScript. <a href="/research/">Browse the studies</a> or <a href="/development/">view the projects</a>.</noscript>
      <div className="reader-bar">
        <Link className="identity" href="/"><BookOpen size={20} strokeWidth={1.6} />Ivan Chen</Link>
        <nav aria-label="Portfolio views">
          <button onClick={() => go(1)}><List size={17} />Contents</button>
          <Link href="/">List view</Link>
          <a href="/resume.pdf">Résumé ↗</a>
        </nav>
      </div>
      <div className="volume" data-single={single} ref={book} tabIndex={-1} role="region" aria-label="Portfolio book"
        onClick={event => {
          const target = event.target as Element;
          const link = target.closest('a[href^="#page-"]');
          if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
            event.preventDefault();
            go(Number(link.getAttribute("href")!.slice(6)) - 1);
          } else if (!target.closest("a,button") && !window.getSelection()?.toString()) {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            if (x < .12) go(current - step);
            if (x > .88) go(current + step);
          }
        }}
        onPointerDown={e => {
          swipe.current = e.isPrimary && e.button === 0 ? {x:e.clientX, y:e.clientY} : null;
        }}
        onPointerCancel={() => { swipe.current = null; }}
        onPointerUp={e => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || !e.isPrimary || window.getSelection()?.toString()) return;
          const dx = e.clientX - start.x;
          if (Math.abs(dx) > Math.max(42, Math.abs(e.clientY - start.y) * 1.4)) go(current + (dx < 0 ? step : -step));
        }}>
        {pages.map((content, i) => {
          const visible = i >= current && i < current + step;
          const leaving = turn && i >= turn.from && i < turn.from + step;
          return <section key={i} className="leaf" id={"page-" + (i+1)} hidden={!visible && !leaving} inert={!visible}
            aria-label={(i === 0 ? "Cover" : titles[Math.floor(i / 2)]) + ", page " + (i + 1)}>
            {content}
            <div className="folio-number"><span>{formatPage(i)}</span><span>{i % 2 ? titles[Math.floor(i / 2)] : "Ivan Chen"}</span></div>
          </section>;
        })}
      </div>
      <nav className="reader-controls" aria-label="Turn pages">
        <button aria-label="Previous page" disabled={current === 0} onClick={() => go(current - step)}><ArrowLeft /></button>
        <div aria-live="polite" aria-atomic="true">
          <span>{single && current === 0 ? "Cover" : chapter}</span>
          <span>{range} / {pages.length}</span>
        </div>
        <button aria-label={current === last ? "Return to cover" : "Next page"} onClick={() => go(current === last ? 0 : current + step)}>
          {current === last ? <BookOpen /> : <ArrowRight />}
        </button>
      </nav>
    </main>
  );
}
