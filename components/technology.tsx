import {
  siCloudflare, siCplusplus, siDocker, siGit, siGithubactions, siHandshake,
  siHuggingface, siJavascript, siNextdotjs, siNodedotjs, siOpencv, siPostgresql,
  siPython, siPytorch, siReact, siRust, siSwift, siTypescript, siScikitlearn,
  type SimpleIcon,
} from "simple-icons";

const languages = {
  Python: siPython, TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs,
  "Node.js": siNodedotjs, Swift: siSwift, "C++": siCplusplus, Rust: siRust,
  JavaScript: siJavascript,
};
const tools = {
  PyTorch: siPytorch, OpenCV: siOpencv, PostgreSQL: siPostgresql, Docker: siDocker,
  Git: siGit, Cloudflare: siCloudflare, "GitHub Actions": siGithubactions,
  "Hugging Face": siHuggingface, "scikit-learn": siScikitlearn,
};
const stack: Record<string, SimpleIcon> = {...languages,...tools};
function Logo({icon, color}: {icon: SimpleIcon; color?:string}) {
  return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill={color ?? "#"+icon.hex}>
    <path d={icon.path} />
  </svg>;
}

export function CompanyLogo({company}:{company:string}) {
  return <span className="emblem" data-company={company} aria-hidden="true">
    {company==="Cloudflare" ? <Logo icon={siCloudflare}/> :
     company==="Handshake AI" ? <Logo icon={siHandshake} color="#151515"/> :
     company==="Slice Consulting" ?
      /* eslint-disable-next-line @next/next/no-img-element */
      <img src="/showcase/slice/slice-mark.png" alt="" width="25" height="27"/> :
      company.split(" ").slice(0,2).map(word=>word[0]).join("")}
  </span>;
}

function Technology({name}:{name:string}) {
  const color = ({"Next.js":"currentColor",Rust:"currentColor",Python:"#438fca",
    "C++":"#589dd6",PostgreSQL:"#508fcb",OpenCV:"#6194e9"} as Record<string,string>)[name];
  return <span className="technology">{stack[name] && <Logo icon={stack[name]} color={color}/>}{name}</span>;
}

export function Technologies({names}:{names:string[]}) {
  return <div className="tech-tags">{names.map(name=><Technology key={name} name={name}/>)}</div>;
}

export function SkillRows() {
  return <div className="skill-lines">
    {[languages,tools].map((group,i) => <div className="skill-line" key={i}>
      {[0,1].map(copy=><div key={copy} aria-hidden={copy===1 ? true: undefined}>
        {Object.keys(group).map(name=><Technology key={name} name={name}/>)}
      </div>)}
    </div>)}
  </div>;
}
