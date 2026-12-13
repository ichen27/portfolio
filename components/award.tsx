import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function Cup() {
  return <svg width="41" height="41" viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#cb8028" d="M3 6h26v8h-2v2h-3v2H8v-2H5v-2H3zm2 2v5h2v1h18v-1h2V8z" fillRule="evenodd"/>
    <path fill="#ffc861" d="M8 4h16v11h-2v3h-3v2h-2v4h4v2H11v-2h4v-4h-2v-2h-3v-3H8z"/>
    <path fill="#ffec9b" d="M8 4h16v2H8zm2 4h2v6h-2zM3 1h1v3H3zM2 2h3v1H2zm26 16h1v5h-1zm-2 2h5v1h-5z"/>
    <path fill="#d88d31" d="M21 6h3v9h-2v3h-3v2h-4v-2h3v-2h2v-2h1zM9 26h14v3H9z"/>
  </svg>;
}

export function Award({ detail = false }: { detail?: boolean }) {
  const title = <><Cup/><span><strong>Cloudflare Global Intern Hackathon <span>Winner · 2026</span></strong>
    <small>FlareNet · Emergency dispatch agent</small></span></>;
  if (!detail) return <Link href="/work/flarenet/" className="award">{title}<ArrowUpRight size={18}/></Link>;
  return <section className="award-story" id="flarenet" aria-label="Hackathon award">
    <h2 className="award">{title}</h2>
    <p>My team won Cloudflare’s 2026 Global Intern Hackathon. We built FlareNet, an emergency dispatch agent inspired by the strain on emergency services during flooding in Sudan. The event brought together more than 240 interns across five cities.</p>
    <div className="small-links">
      <Link href="/work/flarenet/">Read the story →</Link>
      <Link href="/work/flarenet/#demo">Walk through a report ↗</Link>
    </div>
  </section>;
}
