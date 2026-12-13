import Link from "next/link";
import { PortfolioShell } from "@/components/portfolio-shell";
import { Award } from "@/components/award";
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
      <Award detail />
      <section id="experience" aria-label="Roles" className="experience-list">
        {experience.map(([company, role, date, description]) => (
          <article className="experience" key={company}>
            <div className="experience-top"><h2>{company}</h2><span className="date">{date}</span></div>
            <p className="role">{role}</p>
            <p>{description}</p>
            {company === "Handshake AI" && (
              <p className="small-links"><Link href="/work/handshake-benchmarks/">Benchmark methods & results →</Link></p>
            )}
            {company === "Slice Consulting" && <p className="small-links"><Link href="/work/slice-os/">Slice OS product story →</Link></p>}
            {company === "Cloudflare" && (
              <p className="small-links">
                <Link href="/work/cloudflare-metrics/">Business metrics →</Link>
                <Link href="/work/cloudflare-forecasting/">Forecasting →</Link>
              </p>
            )}
          </article>
        ))}
      </section>
      <section className="skills">
        <h2>Technical work</h2>
        <dl>
          <dt>Agent systems</dt><dd>Tool calling, MCP servers, skills, retrieval and <Link href="/work/handshake-benchmarks/">evaluation harnesses</Link>.</dd>
          <dt>Software engineering</dt><dd>Python, TypeScript, SQL, Java, C++, Rust and Swift. <Link href="/work/slice-os/">Full-stack applications</Link> with React, Next.js, PostgreSQL, Docker and GitHub Actions.</dd>
          <dt>Machine learning</dt><dd>PyTorch, OpenCV, scikit-learn, <Link href="/work/understudy/">reinforcement and imitation learning</Link>, and <Link href="/work/swingscope/">Core ML deployment</Link>.</dd>
          <dt>Product</dt><dd>Roadmaps, requirements, <Link href="/work/cloudflare-metrics/">metric design</Link> and <Link href="/work/restaurant-ordering/">end-to-end prototypes</Link>.</dd>
        </dl>
      </section>
    </PortfolioShell>
  );
}
