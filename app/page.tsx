import Link from "next/link";
import { BookOpen, ChevronDown, Cloud, Handshake, Layers, MapPin } from "lucide-react";
import { developmentWork, researchWork } from "@/lib/work";
import { experience } from "@/lib/experience";
import { ContactLinks, PortfolioShell } from "@/components/portfolio-shell";
import { Portrait } from "@/components/site-tools";
import { Activity } from "@/components/activity";
import { Study } from "@/components/study";

const roles = [
  { company: "Cloudflare", icon: Cloud, href: "/work/cloudflare-forecasting/", link: "Forecasting case study" },
  { company: "Handshake AI", icon: Handshake, href: "/work/handshake-benchmarks/", link: "Benchmark results" },
  { company: "Slice Consulting", icon: Layers, href: "/experience/", link: "Full experience" },
];
const projects = [
  { slug: "restaurant-ordering", title: "Far East", description: "A phone ordering demo for my parents’ restaurant. It checks the menu and sends a ticket to the kitchen." },
  { slug: "clearflow", title: "ClearFlow", description: "A macOS dictation app that transcribes speech locally and types the result into the active app." },
];

export default function HomePage() {
  return (
    <PortfolioShell active="Home">
      <header className="profile">
        <Portrait />
        <div className="profile-copy">
          <div className="profile-name"><h1>Ivan Chen</h1><a href="https://github.com/ichen27">@ichen27</a></div>
          <p><MapPin size={14}/>Computer science at Syracuse University</p>
          <ContactLinks />
        </div>
        <Link href="/book/" className="course" aria-label="Open the illustrated portfolio book">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/course.svg" width="168" height="78" alt=""/>
          <span><BookOpen size={13} />Flip through the book →</span>
        </Link>
      </header>
      <div className="overview">
        <ul className="intro-notes">
          <li>I design coding challenges at <Link href="/work/handshake-benchmarks/">Handshake AI</Link> to find out where agents go wrong.</li>
          <li>At <Link href="/work/cloudflare-forecasting/">Cloudflare</Link>, I worked on forecasting tools for the Professional Services team.</li>
          <li>I built a phone ordering demo for <Link href="/work/restaurant-ordering/">my parents’ restaurant</Link>.</li>
        </ul>
        <section id="experience">
          <div className="section-heading"><h2>Experience</h2><Link href="/experience/">All roles →</Link></div>
          <div className="role-list">
            {roles.map(({ company, icon: Icon, href, link }) => {
              const [, role, date, description] = experience.find(row => row[0] === company)!;
              return (
                <details key={company}>
                  <summary>
                    <span className="emblem"><Icon size={20} /></span>
                    <span><strong>{company}</strong><small>{role}</small></span>
                    <span className="role-date">{date}</span>
                    <ChevronDown size={15}/>
                  </summary>
                  <p>{description} <Link href={href}>{link} →</Link></p>
                </details>
              );
            })}
          </div>
        </section>
        <section id="research">
          <span id="work" aria-hidden="true" />
          <div className="section-heading"><h2>Research</h2><Link href="/research/">All studies →</Link></div>
          <Study item={researchWork[0]} />
        </section>
        <section id="development">
          <div className="section-heading"><h2>Projects</h2><Link href="/development/">All projects →</Link></div>
          <div className="projects">
            {projects.map(({slug, title, description}) => {
              const item = developmentWork.find(entry => entry.slug === slug)!;
              const image = item.image!;
              return (
                <article key={slug}>
                  <Link href={`/work/${slug}/`}>
                    <span className="project-preview">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.src} alt={image.alt} loading="lazy" width={image.width} height={image.height} />
                    </span>
                    <h3>{title} ↗</h3>
                  </Link>
                  <p>{description}</p>
                  <a href={item.links![0].href}>Source code ↗<span className="sr-only"> for {title}</span></a>
                </article>
              );
            })}
          </div>
        </section>
        <section>
          <div className="section-heading"><h2>GitHub activity</h2><a href="https://github.com/ichen27">View profile ↗</a></div>
          <Activity />
        </section>
        <section id="about">
          <div className="section-heading"><h2>Outside of work</h2><Link href="/about/">About me →</Link></div>
          <p className="personal">I picked up golf in 2024 and reached a 15 handicap two years later. My <Link href="/book/">portfolio book</Link> has a little of that story on the cover.</p>
        </section>
      </div>
    </PortfolioShell>
  );
}
