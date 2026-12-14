import Link from "next/link";
import { ArrowUpRight, Github, Play } from "lucide-react";
import { demoLabel } from "@/lib/demos";
import { selectedProjects, type Work } from "@/lib/work";
import { Technologies } from "./technology";

const tech: Record<string, string[]> = {
  "slice-os":["TypeScript","React","Cloudflare","MCP"],
  "agent-harnesses":["Node.js","Git","GitHub Actions"],
  "understudy":["Python","PyTorch","MuJoCo","PPO"],
  "swingscope":["Swift","Python","PyTorch","Core ML"],
  "restaurant-ordering":["TypeScript","Twilio","PostgreSQL"],
  "knowledge-base":["Go","Markdown","MCP"],
  "vision-training":["YOLO","Python","OpenCV"],
  "cad-application":["Rust","WebGL","C++"],
  "clearflow":["Swift","macOS","Speech"],
  "cusesublets":["Housing","Marketplace"],
  "messaging":["Agent systems","Search"],
  "launcher":["MCP","Developer tools"],
  "walkthroughs":["3D","Spatial capture"],
};
const copy: Record<string,string> = {
  "restaurant-ordering":"A voice agent for my parents’ restaurant. The demo follows a scripted phone order through menu validation and into the kitchen queue.",
  "slice-os":"An app launcher I built for Slice Consulting. Members create tools with AI, preview changes and share apps with the firm.",
  "agent-harnesses":"A maintenance agent that checks its own fixes. A regression test has to fail on the original code and pass on the patch.",
  "understudy":"I trained a policy on 4,096 simulated arms. Guided by a wrist camera and a vision model, the real arm lifted and held a ball in two of three trials.",
  "swingscope":"An iPhone golf simulator. I trained the ball detector on 4,342 synthetic clips and deployed it with Core ML.",
};
const previews: Record<string,[string,string]> = {
  "understudy":["teacher","Simulated pickup"],
  "swingscope":["golf","Synthetic replay"],
  "clearflow":["clearflow","Dictation demo"],
  "vision-training":["checkers","Earlier checkers prototype"],
  "restaurant-ordering":["mei","Scripted call"],
  "knowledge-base":["knowledge","Workspace demo"],
};

export function ProjectRow({item}:{item:Work}) {
  const {slug,title}=item;
  const clip=previews[slug];
  const src=clip ? "/showcase/"+clip[0]+".jpg" : item.image?.src;
  const href="/work/"+slug+"/";
  const source=item.links?.find(link=>/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(link.href));
  return <article className={src?"work-row":"work-row text-only"}>
    {src && <Link href={href+"#demo"} className="thumbnail" aria-label={demoLabel(slug)+" for "+title} data-kind={clip?"movie":slug}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={clip?clip[1]:item.image?.alt ?? ""} loading="lazy"/>
      {clip && <span><Play size={10} fill="currentColor"/>{clip[1]}</span>}
    </Link>}
    <div className="work-copy">
      <div className="work-title">
        <h3><Link href={href}>{title}</Link></h3>
        <div className="work-actions">
          <Link href={href+"#demo"}><ArrowUpRight size={12}/>{demoLabel(slug)}<span className="sr-only"> for {title}</span></Link>
          {source && <a href={source.href}><Github size={12}/>Code<span className="sr-only"> for {title}</span></a>}
        </div>
      </div>
      <p>{copy[slug] ?? item.summary}</p>
      <Technologies names={tech[slug] ?? [item.area]}/>
      <Link href={href} className="read-work">Read article →<span className="sr-only"> {title}</span></Link>
    </div>
  </article>;
}

export function SelectedWork() {
  return <div className="work-list">{selectedProjects.map(item=><ProjectRow key={item.slug} item={item}/>)}</div>;
}
