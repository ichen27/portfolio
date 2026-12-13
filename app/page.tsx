import Link from "next/link";
import { developmentWork, researchWork } from "@/lib/work";
import { experience } from "@/lib/experience";
import { ContactLinks, PortfolioShell } from "@/components/portfolio-shell";
import { Study } from "@/components/study";
import { TorusKnot } from "@/components/torus-knot";

const restaurant = developmentWork.find(item => item.slug === "restaurant-ordering")!;
const demo = restaurant.image!;

export default function HomePage() {
  return (
    <PortfolioShell active="Home">
      <header className="introduction">
        <div>
          <h1>I study computer science at Syracuse University.</h1>
          <p>I design coding challenges for AI agents at <Link href="/work/handshake-benchmarks/">Handshake AI</Link>. I’ve built <Link href="/work/cloudflare-forecasting/">forecasting tools for Cloudflare</Link> and a <Link href="#development">phone ordering demo for my parents’ restaurant</Link>.</p>
          <div className="home-links">
            <ContactLinks />
            <Link href="/book/">Flip through the book →</Link>
          </div>
        </div>
        <TorusKnot />
      </header>

      <section id="research">
        <span id="work" aria-hidden="true" />
        <div className="section-heading">
          <h2>Research</h2>
          <Link href="/research/">All studies →</Link>
        </div>
        <Study item={researchWork[0]} />
      </section>

      <section id="development">
        <div className="section-heading">
          <h2>Development</h2>
          <Link href="/development/">All projects →</Link>
        </div>
        <article className="research-row">
          <div>
            <p className="work-meta">Far East · Working demo</p>
            <h3><Link href={`/work/${restaurant.slug}/`}>Taking phone orders at my parents’ restaurant</Link></h3>
            <p className="finding">I built a voice agent to take orders, check them against the menu, and send them to the kitchen. The demo uses scripted calls and sample orders.</p>
            <div className="research-links">
              <Link href={`/work/${restaurant.slug}/`}>See the project →</Link>
              <a href={restaurant.links![0].href}>Source code ↗</a>
            </div>
          </div>
          <a href={demo.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={demo.src} alt={demo.alt} width={demo.width} height={demo.height} loading="lazy" />
          </a>
        </article>
      </section>

      <section id="experience">
        <div className="section-heading">
          <h2>Experience</h2>
          <Link href="/experience/">All roles →</Link>
        </div>
        <ul className="roles">
          {experience.slice(0, 3).map(([company, role, date]) => (
            <li key={company}><strong>{company}</strong><span>{role}</span><span>{date}</span></li>
          ))}
        </ul>
      </section>

      <section id="about">
        <div className="section-heading">
          <h2>Outside of work</h2>
          <Link href="/about/">About me →</Link>
        </div>
        <p className="personal">I picked up golf in 2024. Two years later, I was playing off a 15 handicap.</p>
      </section>
    </PortfolioShell>
  );
}
