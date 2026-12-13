import Link from "next/link";
import { BookOpen, ChevronDown, Cloud, Handshake, Layers, MapPin } from "lucide-react";
import benchmarks from "@/public/artifacts/handshake-benchmarks.json";
import { Award } from "@/components/award";
import { Practice } from "@/components/practice";
import { SelectedWork } from "@/components/selected-work";
import { researchWork } from "@/lib/work";
import { experience } from "@/lib/experience";
import { ContactLinks, PortfolioShell } from "@/components/portfolio-shell";
import { Portrait } from "@/components/site-tools";
import { Activity } from "@/components/activity";
import { Study } from "@/components/study";

const roles = [
  { company: "Cloudflare", icon: Cloud, href: "/work/cloudflare-forecasting/", link: "Forecasting case study" },
  { company: "Handshake AI", icon: Handshake, href: "/work/handshake-benchmarks/", link: "Benchmark results" },
  { company: "Slice Consulting", icon: Layers, href: "/work/slice-os/", link: "Inside Slice OS" },
];
export default function HomePage() {
  return (
    <PortfolioShell active="Home">
      <header className="profile">
        <Portrait />
        <div className="profile-copy">
          <div className="profile-name"><h1>Ivan Chen</h1><a href="https://github.com/ichen27">@ichen27</a></div>
          <p><MapPin size={14}/>Syracuse University · CS ’27</p>
          <ContactLinks />
        </div>
        <Link href="/book/" className="course" aria-label="Open the illustrated portfolio book">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/course.svg" width="168" height="78" alt=""/>
          <span><BookOpen size={13} />Flip through the book →</span>
        </Link>
      </header>
      <div className="overview">
        <Award />
        <ul className="intro-notes">
          <li>I build <Link href="/work/agent-harnesses/">agent harnesses</Link> and design <Link href="/work/handshake-benchmarks/">coding evaluations</Link> to find out where agents fail.</li>
          <li>I lead <Link href="/work/slice-os/">Slice OS</Link>, an app launcher for my consulting firm, and train models for <Link href="/work/understudy/">robotics</Link> and <Link href="/work/swingscope/">golf simulation</Link>.</li>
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
          <Practice />
          <Activity />
        </section>
        <section id="about">
          <div className="section-heading"><h2>Outside of work</h2><Link href="/about/">About me →</Link></div>
          <p className="personal">I picked up golf in 2024 and reached a 15 handicap two years later. Now I’m trying to <Link href="/work/swingscope/">measure a golf shot</Link> with just my phone.</p>
        </section>
      </div>
    </PortfolioShell>
  );
}
