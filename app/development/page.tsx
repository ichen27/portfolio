import { demoLabel } from "@/lib/demos";
import Link from "next/link";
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
            {group.slugs.map(getWork).map((item) => {
              const href = "/work/" + item.slug + "/";
              const preview =
                item.slug === "understudy"
                  ? "/showcase/teacher.jpg"
                  : item.slug === "swingscope"
                    ? "/showcase/golf.jpg"
                    : item.image?.src;
              return (
                <article className="project-entry" key={item.slug}>
                  {preview && (
                    <Link href={href + "#demo"} className="project-image" aria-label={item.title}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" src={preview} alt="" />
                    </Link>
                  )}
                  <div className="project-copy">
                    <p className="work-meta">
                      {item.area} · {item.status}
                    </p>
                    <h3>
                      <Link href={href}>{item.title}</Link>
                    </h3>
                    <p>{item.summary}</p>
                    <div className="project-actions">
                      <Link href={href}>
                        Read article →<span className="sr-only"> {item.title}</span>
                      </Link>
                      <Link href={href + "#demo"}>
                        {demoLabel(item.slug)} ↗<span className="sr-only"> {item.title}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        ))}
      </div>
    </PortfolioShell>
  );
}
