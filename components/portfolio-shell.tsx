import Link from "next/link";
import { BookOpen, Github, Linkedin, Mail, FileText } from "lucide-react";
import { allWork, researchWork, cloudflare } from "@/lib/work";
import { SiteTools } from "./site-tools";

const tabs = [
  { label: "Research", href: "/research/" },
  { label: "Projects", href: "/development/" },
  { label: "Experience", href: "/experience/" },
  { label: "About me", href: "/about/" },
] as const;
export type PortfolioTab = typeof tabs[number]["label"];

const destinations = [
  ...tabs.map(tab => ({ title: tab.label, href: tab.href, category:"Page" })),
  {title:"FlareNet · Cloudflare Global Intern Hackathon winner",href:"/experience/#flarenet",category:"Award"},
  {title:"NeetCode · algorithms and SQL",href:"/#practice",category:"Practice"},
  {title:"Portfolio book",href:"/book/",category:"Page"},
  {title:"Résumé",href:"/resume.pdf",category:"PDF"},
  {title:"Email Ivan",href:"mailto:ivanzhchen@gmail.com",category:"Contact"},
  ...allWork.map(item => ({
    title: item.title, keywords: [item.area, item.summary].join(" "), href: "/work/" + item.slug + "/",
    category: researchWork.includes(item) ? "Research" : cloudflare.includes(item) ? "Cloudflare" : "Project",
  })),
];

export function PortfolioShell({ active, children }: { active: PortfolioTab | "Home"; children: React.ReactNode }) {
  return (
    <div className="portfolio-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Ivan Chen home" aria-current={active === "Home" ? "page" : undefined}>
          <svg viewBox="0 0 114 28" aria-hidden="true" fill="currentColor">
            <path d="M0 0h20v5h-7v18h7v5H0v-5h7V5H0zM24 0h6v14h4v6h4v-6h4V0h6v16h-4v6h-4v6h-8v-6h-4v-6h-4zM52 28V6h5V0h14v6h5v22h-6v-9H58v9zm6-15h12V6H58zM81 28V0h6v6h4v5h4v5h4V0h6v28h-6v-5h-4v-5h-4v-5h-4v15z" fillRule="evenodd"/>
            <path d="M108 22h6v6h-6z" fill="var(--accent)"/>
          </svg>
        </Link>
        <nav className="section-tabs" aria-label="Portfolio sections">
          {tabs.map(tab => (
            <Link key={tab.href} href={tab.href} aria-current={active === tab.label ? "page" : undefined}>
              {tab.label}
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
      <a href="/resume.pdf"><FileText size={15}/>Résumé</a>
      <a href="https://github.com/ichen27" aria-label="GitHub"><Github size={16}/></a>
      <a href="https://www.linkedin.com/in/ivanzhchen/" aria-label="LinkedIn"><Linkedin size={16}/></a>
    </div>
  );
}
