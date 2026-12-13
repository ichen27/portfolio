import { clips, type Clip } from "@/lib/clips";

export function DemoClip({ name }: { name: Clip }) {
  const [title, description] = clips[name];
  return <figure className="demo-clip">
    <video controls playsInline muted preload="none" aria-label={title} aria-describedby={name+"-caption"}
      poster={`/showcase/${name}.jpg`} src={`/showcase/${name}.mp4`}/>
    <figcaption id={name+"-caption"}><strong>{title}</strong> · {description}</figcaption>
  </figure>;
}
