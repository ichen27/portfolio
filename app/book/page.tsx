import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import methods from "@/public/artifacts/handshake-methods.json";
import { experience } from "@/lib/experience";
import Reader from "./reader";
import "./book.css";

export const metadata = { title: "Selected work, 2026 — Ivan Chen" };

const chapters = [
  ["Agent research", "What makes a coding task difficult?"],
  ["Restaurant software", "Taking orders at my parents’ restaurant"],
  ["Robotics", "From simulation to a physical arm"],
  ["Experience", "Winning at Cloudflare"],
  ["About me", "Golf and getting in touch"],
];

function Print({ src, alt }: { src: string; alt: string }) {
  // Images are bundled with the static export. The sheet determines their print size.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} draggable={false} />;
}

function Contents() {
  return <div className="print index-page">
    <div className="running">Selected work <span>2026</span></div>
    <h2>Contents</h2>
    <p>I’m a computer science student at Syracuse University. I build software and test how AI agents make decisions.</p>
    <nav aria-label="Chapters">
      {chapters.map(([name, description], i) => {
        const page = i * 2 + 3;
        return <a key={name} href={"#page-" + page}>
          <span>{String(page).padStart(2, "0")}</span>
          <span><strong>{name}</strong><small>{description}</small></span>
          <ArrowUpRight aria-hidden />
        </a>;
      })}
    </nav>
  </div>;
}

function Attempts() {
  const task = methods.rows.find(row => row.id === "M3")!;
  return <div className="trial-art" aria-hidden="true">
    {[task.before, task.after].map(({total, solved}, side) => (
      <div key={side}>
        <span>{side ? "After" : "Before"}</span>
        {Array.from({length: total}, (_, i) => <i key={i} className={i < solved ? "solved" : "miss"} />)}
      </div>
    ))}
  </div>;
}

function TrialTable() {
  return <div className="print">
    <div className="running">Handshake AI <span>Local trials</span></div>
    <h2>Local results</h2>
    <table>
      <caption>Solved attempts / total attempts</caption>
      <thead><tr><th>Task</th><th>Original</th><th>Revised</th></tr></thead>
      <tbody>{methods.rows.map(row => <tr key={row.id}>
        <th scope="row">{row.label}</th>
        <td>{row.before.solved}/{row.before.total}</td>
        <td>{row.after.solved}/{row.after.total}</td>
      </tr>)}</tbody>
    </table>
    <p>Agents handled the extra rules. Several things changed in each revision, so the trials can’t isolate a single cause.</p>
    <div className="book-links"><Link href="/work/handshake-benchmarks/">Read the study ↗</Link><Link href="/research/">All research ↗</Link></div>
  </div>;
}

export default function BookPage() {
  const spreads = [
    [
      <div key="cover" className="print cover-art">
        <div className="running">Portfolio <span>2026</span></div>
        <h1>Ivan Chen</h1>
        <p>Research &amp; software</p>
        <Print src="/book/links.svg" alt="An illustrated golf course at sunset" />
        <a href="#page-2">Open book →</a>
      </div>,
      <Contents key="contents" />,
    ],
    [
      <div key="agents" className="print midnight">
        <div className="running">01 / Research <span>Agent evaluation</span></div>
        <h2>Which evidence<br /> counts?</h2>
        <p>I revised a version control task at Handshake AI. An agent could produce a convincing answer and still fail by using evidence from the wrong scope.</p>
        <Attempts />
        <p>Agents solved both original trials. None of the five attempts on the revision succeeded.</p>
      </div>,
      <TrialTable key="trial" />,
    ],
    [
      <div key="far-east" className="print restaurant">
        <div className="running">02 / Software <span>Mei.ai</span></div>
        <h2>When the phone rings at my parents’ restaurant</h2>
        <Print src="/book/order.svg" alt="Illustration of a phone and a pickup ticket" />
      </div>,
      <div key="order" className="print">
        <div className="running">Voice agent <span>Working demo</span></div>
        <h2>From call to kitchen</h2>
        <p>I built a voice agent to check phone orders against the menu and send a ticket to the kitchen.</p>
        <figure>
          <a href="/artifacts/restaurant-ordering.png"><Print src="/artifacts/restaurant-ordering.png" alt="Open the full-size demo order board" /></a>
          <figcaption>Demo board with scripted calls and sample orders.</figcaption>
        </figure>
        <div className="book-links"><Link href="/work/restaurant-ordering/">Read the project ↗</Link><Link href="/development/">All projects ↗</Link></div>
      </div>,
    ],
    [
      <div key="teacher" className="print blueprint">
        <div className="running">03 / Robotics <span>Understudy</span></div>
        <h2>4,096 arms</h2>
        <p>I trained thousands of simulated arms in parallel to learn one move. Pick up a foam golf ball and hold it.</p>
        <Print src="/showcase/teacher.jpg" alt="A simulated robot arm grasping the orange ball in MuJoCo" />
        <p>The teacher knew where the ball was. I wanted its student to find it with a camera.</p>
      </div>,
      <div key="student" className="print">
        <div className="running">Wrist camera <span>Real arm</span></div>
        <h2>A student takes over</h2>
        <p>I trained a smaller network to imitate the teacher from images and joint readings.</p>
        <figure><a href="/showcase/arm.jpg"><Print src="/showcase/arm.jpg" alt="The ball in the real wrist camera and the student model’s mask" /></a>
          <figcaption>The wrist camera and the mask the student sees.</figcaption>
        </figure>
        <p>It lifted and held the ball in two of three live-video attempts. On the third, the ball was mostly out of view and the arm stopped.</p>
        <div className="book-links"><Link href="/work/understudy/">Watch the pickup ↗</Link></div>
      </div>,
    ],
    [
      <div key="forecast" className="print ochre">
        <div className="running">04 / Experience <span>Summer 2026</span></div>
        <h2>Winning at Cloudflare</h2>
        <p>My team won Cloudflare’s Global Intern Hackathon with FlareNet, an emergency dispatch agent.</p>
        <div className="formula"><span>240+ interns</span><span>Five cities</span><span>Winning team</span></div>
        <p>As a product manager intern, I also built a shared data layer for agents and worked on sales forecasting.</p>
        <div className="book-links"><Link href="/work/cloudflare-forecasting/">Explore forecasting ↗</Link></div>
      </div>,
      <div key="roles" className="print">
        <div className="running">Selected roles <span>2025–26</span></div>
        <h2>Experience</h2>
        <ol className="employment">{experience.map(([company,role,date]) => <li key={company}><strong>{company}</strong><span>{role}</span><small>{date}</small></li>)}</ol>
        <div className="book-links"><Link href="/experience/">Full experience ↗</Link><Link href="/work/slice-os/">Slice OS ↗</Link><a href="/resume.pdf">Résumé ↗</a></div>
      </div>,
    ],
    [
      <div key="golf" className="print course">
        <div className="running">05 / About me <span>Golf</span></div>
        <h2>Off the clock</h2>
        <Print src="/book/golf.svg" alt="A pen drawing of a putting green" />
        <p>I picked up golf in 2024. Two years later, I reached a 15 handicap.</p>
        <div className="book-links"><Link href="/work/swingscope/">See my golf simulator ↗</Link></div>
      </div>,
      <div key="contact" className="print colophon">
        <div className="running">Ivan Chen <span>2026</span></div>
        <h2>Get in touch</h2>
        <a href="mailto:ivanzhchen@gmail.com">ivanzhchen@gmail.com ↗</a>
        <div className="book-links"><a href="https://github.com/ichen27">GitHub ↗</a><a href="https://www.linkedin.com/in/ivanzhchen/">LinkedIn ↗</a><a href="/resume.pdf">Résumé ↗</a></div>
        <a href="#page-1">← Back to the cover</a>
      </div>,
    ],
  ];
  return <Reader pages={spreads.flat()} titles={["Contents", ...chapters.map(([name]) => name)]} />;
}
