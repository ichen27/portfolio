import type { Work } from "./work";
import pickups from "@/public/showcase/pickups.json";
import flight from "@/public/showcase/flight.json";

const github = "https://github.com/ichen27/";
const golf = github + "golf-launch-monitor-ios";
const arm = github + "physical-ai-research";

export const flightRows = [
  { label: "Initial · recorded spin", data: flight.pooled.initial },
  { label: "Fitted · recorded spin", data: flight.pooled.calibrated },
  { label: "Fitted · estimated spin", data: flight.pooled.estimated_spin },
  { label: "Fitted · median spin", data: flight.pooled.median_spin },
];

export const showcase: Work[] = [
  {
    slug: "slice-os", title: "Slice OS", area: "AI products · TypeScript · MCP", status: "Internal platform",
    summary: "I led development of an internal platform for Slice Consulting. I built a shared wiki and an interview scheduler that expose 23 tools to members’ agents.",
    question: "How do you give a new consultant and their AI assistant the same starting point?",
    context: "Our teams change every semester. I wanted the next team to inherit the firm’s software, the decisions behind it and a way to build on both.",
    image: { src: "/showcase/wiki.png", width: 2880, height: 1800, alt: "Slice Wiki graph connecting pages by subject and author",
      caption: "Slice Wiki links project pages, topics and personal notes. The public demo uses a fictional firm." },
    flow: ["Read the Slice OS skill", "Search the wiki", "Open the source page", "Save a versioned edit"],
    sections: [
      {title: "A platform for the next team", text: "I led the team building our shared application platform, from the product roadmap to the release process. Shared libraries and automated checks give each app a common starting point. A consultant can publish an app or share a skill that explains how to do a recurring task."},
      {title: "A skill tells an agent where to start", text: "I wrote a Slice OS skill that directs assistants to the firm’s tools and knowledge. I built the wiki so an assistant can follow a link, inspect a page’s history or append a decision using the same permissions as the consultant. Its 11 tools work on the pages people edit directly."},
      {title: "A product decision in the scheduler", text: "“After 3 next week” sounds useful until you have to book an interview. I made the agent extract preferences and the app handle time zones, availability and confidence rules. The coordinator can correct the interpretation and approves each message and booking."},
      {title: "What I tested", text: "The scheduler exposes 12 tools, including time-slot search and candidate history. I exercised the workflow with fictional replies in a local copy of the platform. Live inbox and calendar delivery still need validation."},
    ],
    additionalFigures: [{src: "/showcase/scheduling.png", width: 1440, height: 900, alt: "Scheduling review screen showing a proposed interview slot beside a sample reply", caption: "Interview Scheduling keeps the candidate’s words visible beside the proposed booking. All names and times are examples."}],
    links: [
      { label: "Slice Wiki · code and local demo", href: github+"slice-wiki" },
      { label: "Interview Scheduling · code and tests", href: github+"slice-interview-scheduling" },
      { label: "Related work on a graph-based knowledge system", href: "/work/knowledge-base/" },
    ],
  },
  {
    slug: "agent-harnesses", title: "Nightshift", area: "Agent harnesses · Node.js · GitHub Actions", status: "Supervised runs",
    summary: "I built a coding agent harness that checks a patch against the original code and leaves a pull request for review when the evidence falls short.",
    question: "How can a maintenance agent prove that its fix actually changed something?",
    context: "I wanted small repairs to keep moving overnight. The tricky part was deciding when I could trust the proposed change without reading the agent’s explanation.",
    image: {src:"/showcase/nightshift.png", width:2000, height:2840, alt:"Nightshift project list and a report of proposals, changes and rollbacks", caption:"A sample nightly report with fictional repositories. The totals illustrate the interface."},
    flow: ["Check baseline", "Propose one patch", "Replay the new test on old code", "Check the patch", "Report the decision"],
    sections: [
      {title:"Separating the author from the reviewer", text:"The agent works in a disposable copy of the repository. A separate program owns the GitHub connection, checks the proposed diff and decides what to do with it. The agent can propose one maintenance change per project."},
      {title:"A passing test is only half the evidence", text:"For a bug fix, I run the new regression test on the original code. If the test already passes, it doesn’t demonstrate the bug. I also check that the patch didn’t reduce the number of tests or change how the checks run."},
      {title:"What happened on a real repository", text:"In a supervised run the harness pushed a change and opened a pull request. It left the change for review. I verified 115 automated tests across the rules, nightly workflow, measurement and reporting suites. Automatic merging and deployment still need an end-to-end run."},
    ],
    links: [
      {label:"Source and setup",href:github+"nightshift"}, {label:"Decision rules and tests",href:github+"nightshift/blob/5d9d3a157f68c26eb3f1553417ec3e82fa94af5b/tests/rules.test.mjs"},
      {label:"Related experiment · cost and correctness across 60 agent runs",href:"/work/decision-models/"},
    ],
  },
  {
    slug: "understudy", title: "Understudy", area: "Robotics · PPO · Isaac Lab · MuJoCo", status: "Physical prototype",
    question: "Can an arm trained in simulation pick up a real ball using a wrist camera?",
    summary: "I trained a robot arm in simulation, then let a vision model control the physical arm. It lifted and held the ball in two of three live-video attempts.",
    finding: "A student model trained in simulation completed two of three recorded pickups using live video. On the third, the ball was mostly outside the camera’s view and the arm stopped.",
    videos: ["arm","teacher"],
    evidence: {label:"Three ways to guide the same arm", summary: pickups.condition, headers:["Input","Attempted","Lifted and held"],
      rows: pickups.hardware.map(r=>[r.mode,String(r.attempts),String(r.held)]), download:"/showcase/pickups.json"},
    additionalFigures: [{src:"/showcase/arm-runs.png", width:1404, height:731, alt:"Outcomes by distance and input, including refusals near the edge of camera coverage", caption:"Physical trials, November 25–27. Gray squares include runs where the arm declined to attempt a pickup. The table counts attempts only."}],
    sections: [
      {title:"Training a teacher", text:"I used reinforcement learning (PPO) with 4,096 simulated arms in NVIDIA Isaac Lab. The teacher could see the ball’s coordinates. After I remodeled the fingers and changed how I commanded the joints, I checked the policy in a second simulator, MuJoCo. It lifted the ball in 200 of 200 trials and held it through the end in 96%."},
      {title:"Teaching a camera to take over", text:"I trained three smaller networks to imitate the teacher from wrist images and joint readings. In eight rounds of DAgger, I collected examples from states the students reached themselves. The first camera model missed the real ball because its color differed from the rendered one. I varied the color and compared full images with a simple mask."},
      {title:"What the average hides", text:"With the ball straight ahead, the mask-only model lifted it in 94% of 200 simulations. On 150 cluttered scenes with no ball, it tried to pick something up 12.7% of the time. The color model made that mistake in 2.7%. I would test more empty scenes and camera placements before relying on the arm."},
    ],
    links: [{label:"Research report, code and model comparisons",href:arm},{label:"Individual hardware recordings",href:pickups.source+"/results/real-arm/2026-11-27-first-vision-runs"},{label:"Earlier work · chess detection and checkers hardware",href:"/work/vision-training/"}],
  },
  {
    slug:"swingscope",title:"SwingScope",area:"Computer vision · PyTorch · Core ML · Swift",status:"iPhone prototype",
    summary:"I trained a golf ball detector on 4,342 synthetic clips and built an iPhone golf app that turns a tracked swing into a playable shot.",
    question:"What can a single camera tell a golfer about a shot that disappears into a net?",
    finding:"Across 274 virtual-range shots, fitting the flight model cut mean carry error from 6.88 to 1.65 yards with recorded spin. When I estimated spin, error climbed to 6.68 yards.",
    videos:["golf"],
    evidence:{label:"How much does spin matter?",summary:"Mean absolute error in yards against normalized TrackMan output. I held out each of six dates in turn. The flight study used exported launch readings, separate from the synthetic camera tests.",
      headers:["Flight model","Carry","Lateral"],rows:flightRows.map(({label,data})=>[label,data.carry_yd.mean_abs.toFixed(2),data.carry_side_yd.mean_abs.toFixed(2)]),download:"/showcase/flight.json"},
    sections:[
      {title:"Building the training set",text:"I rendered indoor and outdoor shots at 240 frames per second. I fine-tuned BallNet for seven epochs on 239,909 labeled image patches from 4,342 synthetic clips. The convolutional network predicts whether a patch contains a ball, its center and its apparent diameter."},
      {title:"From pixels to a game",text:"I combined a sequence of detections with camera geometry to estimate launch. I exported the detector to Core ML and built swing capture, replay, a driving range and a closest-to-the-pin game for iPhone."},
      {title:"Where the model breaks down",text:"Estimating spin helped carry distance a little compared with using median spin, but it made lateral error worse. I’m keeping that uncertainty visible. The next test pairs physical phone footage with independent launch readings. Actual landing accuracy remains open."},
    ],
    links:[{label:"iOS app, simulator and training code",href:golf},{label:"Detector weights and training set",href:golf+"/releases/tag/ballnet-shots-v0.1.0"},{label:"Camera and flight experiments",href:golf+"/blob/main/docs/RESULTS.md"}],
  },
];
