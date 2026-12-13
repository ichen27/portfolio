import Link from "next/link";
import { demoLabel } from "@/lib/demos";
import { getWork } from "@/lib/work";
import { Play } from "lucide-react";

const selected = [
  { slug:"slice-os", label:"App launcher · MCP", copy:"I built a launcher where consultants create apps with their AI, share them with teammates and open them from one workspace." },
  { slug:"agent-harnesses", label:"Agent harness · Node.js", copy:"My maintenance agent has to prove a fix. Its regression test must fail on the old code and pass on the patch." },
  { slug:"understudy", label:"Robotics · Reinforcement learning", copy:"I trained a policy with 4,096 simulated arms. On the real arm, a vision model picked up the ball in two of three live-camera attempts." },
  { slug:"swingscope", label:"Computer vision · iOS", copy:"I trained a ball detector on 4,342 synthetic clips, exported it to Core ML and built an iPhone golf simulator." },
];

export function SelectedWork() {
  return <div className="projects">
    {selected.map(({slug, label, copy}) => {
      const item = getWork(slug);
      const source = item.links![0];
      const clip = slug === "understudy" ? "teacher" : item.videos?.[0];
      const preview = clip ? {src: "/showcase/"+clip+".jpg", alt: slug === "understudy" ? "MuJoCo simulation of a robot picking up a ball" : "Golf ball tracking on a synthetic shot"} : item.image!;
      return <article key={slug}>
        <Link href={`/work/${slug}/#demo`}>
          <span className={clip ? "project-preview film" : "project-preview"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.src} alt={preview.alt} loading="lazy"/>
            {clip && <span className="film-label"><Play size={12} fill="currentColor"/> {slug === "understudy" ? "Simulation + real arm" : "Synthetic replay"}</span>}
          </span>
        </Link>
        <h3><Link href={`/work/${slug}/`}>{item.title} ↗</Link></h3>
        <small>{label}</small>
        <p>{copy}</p>
        <div className="project-actions">
          <Link href={`/work/${slug}/`}>Article →</Link>
          <Link href={`/work/${slug}/#demo`}>{demoLabel(slug)} ↗</Link>
          <a href={source.href}>{slug === "slice-os" ? "Launcher code" : "Source"} ↗<span className="sr-only"> for {item.title}</span></a>
        </div>
      </article>;
    })}
  </div>;
}
