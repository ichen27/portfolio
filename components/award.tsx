import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";

export function Award({detail = false}: {detail?:boolean}) {
  const title = <>
    <span className="prize-icon"><Trophy size={21} strokeWidth={1.85}/></span>
    <span><strong>Cloudflare Global Intern Hackathon</strong><small>Winner · 2026 <span>· FlareNet</span></small></span>
  </>;
  if (!detail) return <Link href="/work/flarenet/" className="award">{title}<ArrowUpRight size={16}/></Link>;
  return <section className="award-story" id="flarenet" aria-label="Hackathon award">
    <h2 className="award">{title}</h2>
    <p>My team won Cloudflare’s 2026 Global Intern Hackathon. We built FlareNet, an emergency dispatch agent inspired by the strain on emergency services during flooding in Sudan. The event brought together more than 240 interns across five cities.</p>
    <div className="small-links">
      <Link href="/work/flarenet/">Read the story →</Link>
      <Link href="/work/flarenet/#demo">Walk through a report ↗</Link>
    </div>
  </section>;
}
