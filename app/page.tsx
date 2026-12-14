import Link from "next/link";
import { BookOpen, ChevronDown, ArrowUpRight, FlagTriangleRight } from "lucide-react";
import benchmarks from "@/public/artifacts/handshake-benchmarks.json";
import { Award } from "@/components/award";
import { Practice } from "@/components/practice";
import { SelectedWork } from "@/components/selected-work";
import { researchWork } from "@/lib/work";
import { experience } from "@/lib/experience";
import { ContactLinks, PortfolioShell } from "@/components/portfolio-shell";
import { LocationTime, Portrait } from "@/components/site-tools";
import { SkillsSection } from "@/components/skills-section";
import { CompanyLogo, SkillRows } from "@/components/technology";
import { Activity } from "@/components/activity";
import { Study } from "@/components/study";

const roles = [
  { company: "Cloudflare", href: "/work/cloudflare-forecasting/", link: "Forecasting case study" },
  { company: "Handshake AI", href: "/work/handshake-benchmarks/", link: "Benchmark results" },
  { company: "Slice Consulting", href: "/work/slice-os/", link: "Inside Slice OS" },
];
export default function HomePage() {
  return (
    <PortfolioShell active="Home">
      <header className="profile">
        <Portrait />
        <div className="profile-copy">
          <h1>Ivan Chen <FlagTriangleRight aria-hidden="true" size={18}/></h1>
          <a className="handle" href="https://github.com/ichen27">@ichen27</a>
          <p className="building">Building <Link href="/work/slice-os/">Slice OS</Link><span aria-hidden="true"/></p>
          <LocationTime />
        </div>
      </header>
      <div className="overview">
        <ul className="intro-notes">
          <li>I’m a <strong>software engineer</strong> studying computer science at <strong>Syracuse University ’27</strong>.</li>
          <li>At Handshake AI, I designed <Link href="/work/handshake-benchmarks/">evaluations</Link> for <strong>coding agents</strong>.</li>
          <li>I build <Link href="/work/agent-harnesses/">agent harnesses</Link> and train vision models for <Link href="/work/understudy/">robotics</Link> and an <Link href="/work/swingscope/">iPhone golf simulator</Link>.</li>
        </ul>
        <div className="shortcuts">
          <Award />
          <Link href="/book/" className="edition">
            <span className="book-icon"><BookOpen size={21}/></span>
            <span><strong>Portfolio book</strong><small>12 illustrated pages</small></span>
            <ArrowUpRight size={16}/>
          </Link>
        </div>
        <ContactLinks />
        <SkillsSection><SkillRows /></SkillsSection>
        <section id="experience">
          <div className="section-heading"><h2>Work experience</h2><Link href="/experience/">All roles →</Link></div>
          <div className="role-list">
            {roles.map(({ company, href, link }) => {
              const [, role, date, description] = experience.find(row => row[0] === company)!;
              return (
                <details key={company}>
                  <summary>
                    <CompanyLogo company={company} />
                    <span><strong>{company}</strong>{date.includes("present") && <span className="current">Current</span>}<small>{role}</small></span>
                    <span className="role-date">{date}</span>
                    <ChevronDown size={15}/>
                  </summary>
                  <p>{description} <Link href={href}>{link} →</Link></p>
                </details>
              );
            })}
          </div>
        </section>
        <section id="development">
          <div className="section-heading"><h2>Selected projects</h2><Link href="/development/">All projects →</Link></div>
          <SelectedWork />
          <Link className="more-work" href="/work/restaurant-ordering/">
            <strong>Mei.ai</strong><span>Watch a voice agent turn a call into a kitchen ticket for my parents’ restaurant.</span><span>→</span>
          </Link>
          <Link className="more-work" href="/work/clearflow/">
            <strong>ClearFlow</strong><span>Local speech recognition and dictation for macOS.</span><span>→</span>
          </Link>
        </section>
        <section id="research">
          <span id="work" aria-hidden="true" />
          <div className="section-heading"><h2>Agent evaluations</h2><Link href="/research/">All studies →</Link></div>
          <Study item={researchWork[0]} />
          <Link className="more-work" href="/work/handshake-benchmarks/">
            <strong>Official trials</strong><span>{benchmarks.tasks} archived tasks · {benchmarks.attempts} attempts · {benchmarks.solved} solves</span><span>→</span>
          </Link>
          <Link className="more-work" href="/work/decision-models/">
            <strong>Agent decisions</strong><span>60 runs across 10 use cases · cost, latency and correctness</span><span>→</span>
          </Link>
        </section>
        <section>
          <div className="section-heading"><h2>Engineering practice</h2><a href="https://github.com/ichen27">GitHub ↗</a></div>
          <Activity />
          <Practice />
        </section>
        <section id="about">
          <div className="section-heading"><h2>Outside of work</h2><Link href="/about/">About me →</Link></div>
          <p className="personal">I picked up golf in 2024 and reached a 15 handicap two years later. Now I’m trying to <Link href="/work/swingscope/">measure a golf shot</Link> with just my phone.</p>
        </section>
      </div>
    </PortfolioShell>
  );
}
