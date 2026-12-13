import { demoLabel } from "@/lib/demos";
import Link from "next/link";
import type { Work } from "@/lib/work";
import { ResearchFigure } from "./research-figure";

export function Study({ item }: { item: Work }) {
  return (
    <article className="research-row">
      <div>
        <p className="work-meta">{item.area}</p>
        <h3><Link href={`/work/${item.slug}/`}>{item.title}</Link></h3>
        <p className="finding">{item.finding}</p>
        <div className="research-links">
          <Link href={`/work/${item.slug}/`}>Read study<span className="sr-only"> on {item.title}</span> →</Link>
          <Link href={`/work/${item.slug}/#demo`}>{demoLabel(item.slug)} ↗</Link>
          {item.evidence && <a download href={item.evidence.download}>Download data<span className="sr-only"> for {item.title}</span> ↓</a>}
        </div>
      </div>
      <ResearchFigure item={item} />
    </article>
  );
}
