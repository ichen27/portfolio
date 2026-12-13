import { researchWork } from "@/lib/work";
import { PortfolioShell } from "@/components/portfolio-shell";
import { Study } from "@/components/study";

export const metadata = { title: "Research — Ivan Chen" };

export default function ResearchPage() {
  return (
    <PortfolioShell active="Research">
      <header className="page-intro">
        <h1>Research</h1>
        <p>I test how coding agents handle conflicting evidence, when specialized decision models help, and how accurately software represents the physical world.</p>
      </header>
      <section id="research" aria-labelledby="studies">
        <span id="work" aria-hidden="true" />
        <h2 id="studies" className="sr-only">Studies</h2>
        {researchWork.map(item => <Study key={item.slug} item={item} />)}
      </section>
    </PortfolioShell>
  );
}
