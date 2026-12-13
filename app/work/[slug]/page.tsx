import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio-shell";
import { DemoClip } from "@/components/clip";
import { ResearchFigure } from "@/components/research-figure";
import { articles, type Chapter } from "@/lib/articles";
import { demoLabel, demos } from "@/lib/demos";
import { ProjectDemo } from "@/components/project-demo";
import { ChevronDown, Play, SlidersHorizontal } from "lucide-react";
import { allWork, cloudflare, researchWork, getWork } from "@/lib/work";

function TextSection({ chapter, id }: { chapter: Chapter; id: string }) {
  const [heading, ...paragraphs] = chapter;
  return (
    <section className="chapter" id={id}>
      <h2>{heading}</h2>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}

export const dynamicParams = false;
export function generateStaticParams() {
  return allWork.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = allWork.find((entry) => entry.slug === slug);
  return { title: item ? `${item.title} — Ivan Chen` : "Not found — Ivan Chen", description: item?.summary };
}
export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = allWork.find((entry) => entry.slug === slug);
  if (!item) notFound();
  const section = cloudflare.includes(item)
    ? "Experience"
    : researchWork.includes(item)
      ? "Research"
      : "Projects";
  const sectionHref = section === "Projects" ? "/development/" : `/${section.toLowerCase()}/`;
  const article = articles[slug];
  const next = getWork(article.next);
  const paragraphs = [...article.opening, ...item.sections.map((s) => s.text), ...article.analysis];
  const minutes = Math.ceil(paragraphs.join(" ").split(/\s+/).length / 215);
  const source = item.links?.find((link) => link.href.startsWith("https://github.com/"));
  const hasDemo = Boolean(demos[slug]);
  const clips = item.videos?.slice(hasDemo ? 0 : 1);
  const figure =
    item.image && !["slice-os", "restaurant-ordering", "clearflow"].includes(slug) ? item.image : undefined;
  return (
    <PortfolioShell active={section}>
      <article className="case-study">
        <nav aria-label="Breadcrumb">
          <Link href={sectionHref}>← {section}</Link>
          <span>Ivan Chen · {minutes} min read</span>
        </nav>
        <header>
          <p className="work-meta">
            {item.title !== article.headline ? item.title : item.area} · {item.status}
          </p>
          <h1>{article.headline}</h1>
          <p className="question">{item.question}</p>
          <div className="article-actions">
            <a href="#demo">
              {hasDemo ? <SlidersHorizontal size={15} /> : <Play size={15} />} {demoLabel(slug)}
            </a>
            <a href="#article">Read article ↓</a>
            {slug === "slice-os" && <a href="https://sliceos.app/">Visit Slice OS ↗</a>}
            {slug === "clearflow" && (
              <a href="https://github.com/ichen27/clearflow/releases/latest">Get the Mac app ↗</a>
            )}
            {slug === "swingscope" && <a href="/showcase/flight/">Launch simulator ↗</a>}
            {source && (
              <a href={source.href}>
                {slug === "slice-os"
                  ? "Launcher source"
                  : slug === "cad-application"
                    ? "Run the alpha"
                    : slug === "vision-training"
                      ? "Checkers code"
                      : "GitHub"}{" "}
                ↗
              </a>
            )}
          </div>
        </header>
        <ProjectDemo item={item} />
        <div id="article" tabIndex={-1}>
          <details className="article-index">
            <summary>
              In this article <ChevronDown size={16} />
            </summary>
            <a href="#opening">{article.opening[0]}</a>
            {item.sections.map((part, i) => (
              <a key={part.title} href={"#section-" + i}>
                {part.title}
              </a>
            ))}
            {item.evidence && <a href="#results-heading">{item.evidence.label}</a>}
            <a href="#analysis">{article.analysis[0]}</a>
          </details>
          <TextSection id="opening" chapter={article.opening} />
          {item.finding && (
            <p className="study-finding">
              <span>Key finding</span>
              {item.finding}
            </p>
          )}
          {item.flow && (
            <figure className="flow-figure">
              <ol className="flow">
                {item.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <figcaption>Simplified workflow</figcaption>
            </figure>
          )}
          {item.sections.map((part, i) => (
            <section id={"section-" + i} className="chapter" key={part.title}>
              <h2>{part.title}</h2>
              <p>{part.text}</p>
              {i === 0 && figure && (
                <figure>
                  <a href={figure.src} aria-label={`Open full-size figure. ${figure.alt}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      src={figure.src}
                      alt={figure.alt}
                      width={figure.width}
                      height={figure.height}
                    />
                  </a>
                  <figcaption>{figure.caption}</figcaption>
                </figure>
              )}
              {i === 0 && clips?.map((name) => <DemoClip key={name} name={name} />)}
            </section>
          ))}
        </div>
        {item.evidence && (
          <section className="evidence" aria-labelledby="results-heading">
            <h2 id="results-heading">{item.evidence.label}</h2>
            {item.slug === "swingscope" && <ResearchFigure item={item} />}
            <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="results-heading">
              <table>
                <caption>{item.evidence.summary}</caption>
                <thead>
                  <tr>
                    {item.evidence.headers.map((label) => (
                      <th scope="col" key={label}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {item.evidence.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((value, i) =>
                        i === 0 ? (
                          <th scope="row" key={i}>
                            {value}
                          </th>
                        ) : (
                          <td key={i}>{value}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a className="data-link" download href={item.evidence.download}>
              Download the recorded data ↓
            </a>
          </section>
        )}

        {item.additionalFigures?.map((figure) => (
          <figure key={figure.src}>
            <a href={figure.src} aria-label={`Open full-size figure. ${figure.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} />
            </a>
            <figcaption>{figure.caption}</figcaption>
          </figure>
        ))}
        <TextSection id="analysis" chapter={article.analysis} />
        {item.links && (
          <section className="sources">
            <h2>Sources &amp; further reading</h2>
            <ul>
              {item.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label} ↗</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="read-next">
          <span>Read next</span>
          <Link href={`/work/${next.slug}/`}>{articles[next.slug].headline} →</Link>
        </div>
        <p className="back-link">
          <Link href={sectionHref}>← {section}</Link> <a href="#demo">Back to demo ↑</a>
        </p>
      </article>
    </PortfolioShell>
  );
}
