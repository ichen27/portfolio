import Link from "next/link";
import { BookOpen, Github, Linkedin, Mail, FileText } from "lucide-react";
import { selectedProjects, researchWork, cloudflare, developmentWork } from "@/lib/work";
import { SiteTools } from "./site-tools";

const tabs = [
  { label: "Projects", href: "/development/" },
  { label: "Research", href: "/research/" },
  { label: "Experience", href: "/experience/" },
  { label: "About me", href: "/about/" },
] as const;
export type PortfolioTab = typeof tabs[number]["label"];

const searchWork = Array.from(new Set([...selectedProjects, ...researchWork, ...cloudflare, ...developmentWork]));
const destinations = [
  {title:"Home", href:"/", category:"Page"},
  ...tabs.map(tab => ({ title: tab.label, href: tab.href, category:"Page" })),
  {title:"NeetCode · algorithms and SQL",href:"/#practice",category:"Practice"},
  {title:"Portfolio book",href:"/book/",category:"Page"},
  {title:"Résumé",href:"/resume.pdf",category:"PDF"},
  {title:"Email Ivan",href:"mailto:ivanzhchen@gmail.com",category:"Contact"},
  ...searchWork.map(item => ({
    title: item.title, keywords: [item.area, item.summary, item.status].join(" "), href: "/work/" + item.slug + "/",
    category: researchWork.includes(item) ? "Research" : cloudflare.includes(item) ? "Cloudflare" : "Project",
  })),
];

export function PortfolioShell({ active, children }: { active: PortfolioTab | "Home"; children: React.ReactNode }) {
  return (
    <div className="portfolio-page">
      <header className="site-header">
        <nav className="section-tabs" aria-label="Portfolio sections">
          <Link href="/" aria-label="Ivan Chen home" aria-current={active === "Home" ? "page" : undefined}>Home</Link>
          {tabs.map(tab => (
            <Link key={tab.href} href={tab.href} aria-current={active === tab.label ? "page" : undefined}>
              {tab.label === "About me" ? "About" : tab.label}
            </Link>
          ))}
        </nav>
        <SiteTools links={destinations} />
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer>
        <Link href="/book/"><BookOpen size={16} />Portfolio book</Link>
        <ContactLinks />
      </footer>
    </div>
  );
}

export function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="mailto:ivanzhchen@gmail.com"><Mail size={15}/>Email me</a>
      <span className="contact-rule" aria-hidden="true"/>
      <a href="https://github.com/ichen27" aria-label="GitHub" title="GitHub"><Github size={15}/></a>
      <a href="https://www.linkedin.com/in/ivanzhchen/" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={15}/></a>
      <a href="/resume.pdf"><FileText size={14}/>Résumé</a>
    </div>
  );
}
