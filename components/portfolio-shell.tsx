import Link from "next/link";

export type PortfolioTab = "Research" | "Development" | "Experience" | "About me";
const tabs: { label: PortfolioTab; href: string }[] = [
  { label: "Research", href: "/research/" },
  { label: "Development", href: "/development/" },
  { label: "Experience", href: "/experience/" },
  { label: "About me", href: "/about/" },
];

export function PortfolioShell({ active, children }: { active: PortfolioTab | "Home"; children: React.ReactNode }) {
  return (
    <div className="portfolio-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-current={active === "Home" ? "page" : undefined}>Ivan Chen</Link>
        <nav className="section-tabs" aria-label="Portfolio sections">
          {tabs.map(tab => (
            <Link key={tab.href} href={tab.href} aria-current={active === tab.label ? "page" : undefined}>
              {tab.label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer>
        <span>Ivan Chen</span>
        <ContactLinks />
      </footer>
    </div>
  );
}

export function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="mailto:ivanzhchen@gmail.com">Email</a>
      <a href="https://github.com/ichen27">GitHub</a>
      <a href="https://www.linkedin.com/in/ivanzhchen/">LinkedIn</a>
      <a href="/resume.pdf">Résumé ↗</a>
    </div>
  );
}
