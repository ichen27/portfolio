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
    slug: "slice-os", title: "Slice OS", area: "App launcher · TypeScript · MCP", status: "Member platform",
    summary: "I built an app launcher for Slice Consulting. Members can find a teammate’s app, build their own with an AI agent and share it with the firm.",
    question: "How do you let any consultant build a tool with an AI agent and put it in the hands of the next team?",
    image: { src: "/showcase/slice/tabs-desktop.png", width: 1280, height: 900, alt: "Slice OS launcher with a search box, app tiles and separate views for owned and shared apps",
      caption: "The actual Slice OS launcher with a fictional member and apps from the platform’s browser tests." },
    flow: ["New app", "Build with an agent", "Preview privately", "Make it live", "Share from the launcher"],
    sections: [
      {title: "What happens when someone clicks New app", text: "The launcher opens an empty workspace with a permanent app ID and a short message for the member’s own AI. The message points the agent to the builder guide. The agent asks what the consultant needs, then publishes the files through Slice’s Model Context Protocol (MCP) tools. The consultant can also open the code and edit it by hand. Neither path requires setting up a repository or a hosting account."},
      {title: "Why I separated publishing from sharing", text: "A working version and an audience are two different decisions. A preview lets owners and editors test a change while everyone else keeps using the live version. Making an app live leaves its access settings alone. An owner can invite a teammate as a viewer, editor or fellow owner. Listing the app for all of Slice makes it available to active members of the firm."},
      {title: "One address across versions", text: "An app keeps the same address under sliceos.app even when its name or contents change. The platform stores versioned files in Cloudflare KV and tracks access and versions in D1. When a member opens a tile, the platform checks their access and selects the version they should see. An editor can inspect an older version in History and bring it back without sending the team a new link."},
      {title: "When a skill is enough", text: "Sometimes the reusable part of a project is a method. Members can share a skill alongside their apps so the next person’s agent can follow the same instructions. I wrote the Slice OS skill to help agents find the right app, tool or page for a task."},
      {title: "Two apps I built for recruiting", text: "A consultant can open Slice Wiki to check the scoring rubric, then Interview Scheduling to review a proposed time. The wiki exposes 11 tools for tasks such as reading linked pages and saving revisions. The scheduler exposes 12 more for tasks including time-slot search and candidate history. Those 23 tools belong to these two apps. The launcher handles discovery, access and release."},
    ],
    additionalFigures: [{src: "/showcase/slice/share-roles-desktop.png", width: 1280, height: 720, alt: "Team hours access settings with an owner and editor in the Slice OS test workspace", caption: "An owner shares a private app with a second member as an editor. The app and both members are test fixtures."}],
    links: [
      { label: "Slice OS · launcher and platform source", href: "https://github.com/sliceconsultingsu/slice-launcher" },
      { label: "How members build, publish and share an app", href: "https://github.com/sliceconsultingsu/slice-launcher/blob/main/docs/member-apps.md" },
      { label: "Open Slice OS · membership required for the workspace", href: "https://sliceos.app/" },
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
