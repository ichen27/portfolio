import { ProjectRow } from "@/components/selected-work";
import { projectGroups, getWork } from "@/lib/work";
import { PortfolioShell } from "@/components/portfolio-shell";
export const metadata = { title: "Projects — Ivan Chen" };
export default function DevelopmentPage() {
  return (
    <PortfolioShell active="Projects">
      <header className="page-intro">
        <h1>Projects</h1>
        <nav className="research-links" aria-label="Project categories">
          {projectGroups.map((group, i) => (
            <a href={"#group-" + i} key={group.title}>
              {group.title}
            </a>
          ))}
        </nav>
      </header>
      <div id="development">
        {projectGroups.map((group, i) => (
          <section className="project-group" key={group.title} id={"group-" + i}>
            <div className="section-heading">
              <h2>{group.title}</h2>
            </div>
            <div className="work-list">
              {group.slugs.map(getWork).map(item => <ProjectRow key={item.slug} item={item} />)}
            </div>
          </section>
        ))}
      </div>
    </PortfolioShell>
  );
}
