"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Camera, PenLine, Clock3, MapPin, Moon, Search, Sun, X } from "lucide-react";

type Destination = { title: string; href: string; category: string; keywords?: string };

export function SiteTools({ links }: { links: Destination[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = links.filter(link => {
    const text = [link.title, link.category, link.keywords, link.href.replaceAll("-", " ")].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  function open() {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    list.current?.scrollTo(0, 0);
    dialog.current?.querySelector("input")?.focus();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* Storage is optional. */ }
  }

  return (
    <div className="site-tools">
      <button className="search-button" aria-label="Search portfolio" aria-keyshortcuts="Meta+k Control+k" onClick={open}>
        <Search size={14}/><span>Search</span><kbd>⌘K</kbd>
      </button>
      <button className="theme-button" aria-label="Toggle light and dark mode" onClick={toggleTheme}>
        <Moon className="moon" size={15} /><Sun className="sun" size={16} />
      </button>
      <dialog ref={dialog} className="site-search" aria-label="Search portfolio"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="search-field">
          <Search size={18} />
          <input type="search" placeholder="Search projects, studies and pages…" aria-label="Search projects, studies and pages"
            value={query} onChange={e => { setQuery(e.target.value); setActive(0); list.current?.scrollTo(0, 0); }}
            onKeyDown={e => {
              if (!results.length) return;
              if (e.key === "Enter") dialog.current?.querySelectorAll("a")[active]?.click();
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const next = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
                setActive(next);
                dialog.current?.querySelectorAll("a")[next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
              }
            }} />
          <button aria-label="Close search" onClick={() => dialog.current?.close()}><X size={18}/></button>
        </div>
        <div ref={list} className="search-results">
          {!results.length && <p role="status">No matches. Try “CAD” or “Cloudflare”.</p>}
          {results.map(({title,href,category}, i) => (
            <a key={href} href={href} data-selected={i === active} onClick={() => dialog.current?.close()}>
              <span>{title}</span><small>{category}</small><ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </dialog>
    </div>
  );
}

export function Portrait() {
  const [photo, setPhoto] = useState(false);
  const label = photo ? "Show illustration" : "Show photo";
  return <button className="portrait" aria-label={label} title={label} onClick={()=>setPhoto(!photo)}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={photo ? "/ivan-chen.png" : "/ivan-ink.webp"} alt="Ivan Chen" width="124" height="124" fetchPriority="high" />
    <span>{photo?<PenLine size={14}/>:<Camera size={14}/>}</span>
  </button>;
}

const eastern = new Intl.DateTimeFormat("en-US", {timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true});
export function LocationTime() {
  const [time, setTime] = useState("");
  useEffect(()=>{
    const refresh=()=>setTime(eastern.format(new Date()));
    refresh();
    const id=setInterval(refresh,1000);
    return ()=>clearInterval(id);
  },[]);
  return <p className="local-time"><MapPin size={13}/> Syracuse, NY <i/><Clock3 size={13}/><span>{time || "Eastern time"}</span></p>;
}
