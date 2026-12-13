import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio-shell";
import { DemoClip } from "@/components/clip";
import { ResearchFigure } from "@/components/research-figure";
import { allWork, cloudflare, researchWork } from "@/lib/work";

export const dynamicParams = false;
export function generateStaticParams() { return allWork.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = allWork.find(entry => entry.slug === slug);
  return { title: item ? `${item.title} — Ivan Chen` : "Not found — Ivan Chen", description: item?.summary };
}
export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = allWork.find(entry => entry.slug === slug);
  if (!item) notFound();
  const section = cloudflare.includes(item) ? "Experience"
    : researchWork.includes(item) ? "Research" : "Projects";
  const sectionHref = section === "Projects" ? "/development/" : `/${section.toLowerCase()}/`;
  return (
    <PortfolioShell active={section}><article className="case-study">
      <nav aria-label="Breadcrumb"><Link href={sectionHref}>← {section}</Link></nav>
      <header>
        <p className="work-meta">{item.area} · {item.status}</p>
        <h1>{item.title}</h1>
        <p className="question">{item.question}</p>
        {item.context && <p className="study-context">{item.context}</p>}
        {item.finding && <p className="study-finding"><span>Finding</span>{item.finding}</p>}
      </header>

      {item.image && item.slug !== "restaurant-ordering" && <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href={item.image.src} aria-label={`Open full-size figure. ${item.image.alt}`}><img loading="lazy" src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} /></a>
        <figcaption>{item.image.caption}</figcaption>
      </figure>}
      {item.videos?.map(name => <DemoClip key={name} name={name} />)}
      {item.evidence && <section className="evidence" aria-labelledby="results-heading">
        <h2 id="results-heading">{item.evidence.label}</h2>
        {item.slug === "swingscope" && <ResearchFigure item={item} />}
        <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="results-heading">
          <table><caption>{item.evidence.summary}</caption>
            <thead><tr>{item.evidence.headers.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{item.evidence.rows.map(row => <tr key={row[0]}>{row.map((value,i) => i === 0 ? <th scope="row" key={i}>{value}</th> : <td key={i}>{value}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <a className="data-link" download href={item.evidence.download}>Download the recorded data ↓</a>
      </section>}

      {item.additionalFigures?.map(figure => <figure key={figure.src}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href={figure.src} aria-label={`Open full-size figure. ${figure.alt}`}><img loading="lazy" src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} /></a>
        <figcaption>{figure.caption}</figcaption>
      </figure>)}
      {item.flow && <figure className="flow-figure"><ol className="flow">{item.flow.map(step => <li key={step}>{step}</li>)}</ol><figcaption>{item.status === "Design in progress" ? "Proposed workflow." : "A simplified view of the workflow described below."}</figcaption></figure>}
      <div className="prose">{item.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>
      {item.links && <section className="sources"><h2>Methods & artifacts</h2><ul>{item.links.map(link => <li key={link.href}><a href={link.href}>{link.label} ↗</a></li>)}</ul></section>}
      <p className="back-link"><Link href={sectionHref}>← {section}</Link></p>
    </article></PortfolioShell>
  );
}
