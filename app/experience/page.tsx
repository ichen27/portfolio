import Link from "next/link";
import { PortfolioShell } from "@/components/portfolio-shell";
import { experience } from "@/lib/experience";

export const metadata = { title: "Experience — Ivan Chen" };

export default function ExperiencePage() {
  return (
    <PortfolioShell active="Experience">
      <header className="page-intro">
        <h1>Experience</h1>
        <p>I’ve worked in AI evaluation, software engineering, and product management while studying computer science at Syracuse University.</p>
        <div className="research-links">
          <a href="/resume.pdf">View résumé (PDF) ↗</a>
          <a href="mailto:ivanzhchen@gmail.com">Email me →</a>
        </div>
      </header>
      <section id="experience" aria-label="Roles" className="experience-list">
        {experience.map(([company, role, date, description]) => (
          <article className="experience" key={company}>
            <div className="experience-top"><h2>{company}</h2><span className="date">{date}</span></div>
            <p className="role">{role}</p>
            <p>{description}</p>
            {company === "Handshake AI" && (
              <p className="small-links"><Link href="/work/handshake-benchmarks/">Benchmark methods & results →</Link></p>
            )}
            {company === "Cloudflare" && (
              <p className="small-links">
                <Link href="/work/cloudflare-metrics/">Business metrics →</Link>
                <Link href="/work/cloudflare-forecasting/">Forecasting →</Link>
              </p>
            )}
          </article>
        ))}
      </section>
    </PortfolioShell>
  );
}
