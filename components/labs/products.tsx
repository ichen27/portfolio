"use client";

import { useState } from "react";
import { Choice, Result, Slider } from "./controls";

const screens = [
  [
    "Search",
    "search-desktop",
    "A consultant searches for “rubric.” The results include the interview guide as well as the rubric itself.",
  ],
  [
    "Read",
    "page-desktop",
    "The interview guide links to the scoring rubric and training notes. Backlinks show where else this page is used.",
  ],
  ["History", "history-desktop", "The page has two versions. A reader can tell who made the change and when."],
  ["Connections", "wiki", "The graph shows how related notes connect through a shared page."],
  [
    "Scheduling",
    "scheduling",
    "In the second app a coordinator checks the proposed slot against the candidate’s words before approving a booking.",
  ],
];

export function SliceTour() {
  const [step, set] = useState(0);
  const [, file, description] = screens[step];
  return (
    <>
      <Choice label="Product tour" options={screens.map((s) => s[0])} index={step} onPick={set} />
      <a className="tour-image" href={`/showcase/${file}.png`} aria-label="Enlarge current screenshot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/showcase/${file}.png`} alt={description} width="1440" height="900" />
      </a>
      <p aria-live="polite">{description}</p>
      <button className="action" onClick={() => set((step + 1) % screens.length)}>
        {step === 4 ? "Restart tour" : "Next screen →"}
      </button>
    </>
  );
}

export function Nightshift() {
  const [checks, set] = useState([true, false, true, true]);
  const labels = [
    "Baseline passes",
    "New test fails on the original code",
    "Patched suite passes",
    "No change to CI or the test runner",
  ];
  const reasons = [
    "A failing baseline makes the comparison inconclusive.",
    "The new test already passes. It cannot demonstrate this bug.",
    "The proposed change still breaks a check.",
    "The patch changes how its own work is judged.",
  ];
  const blocked = checks.indexOf(false);
  return (
    <>
      <div className="patch">
        <code>invoice.ts · duplicate line items</code>
        <code>+ rejectRepeatedLine(order, lineId)</code>
      </div>
      {labels.map((label, i) => (
        <label className="toggle" key={label}>
          <input
            type="checkbox"
            checked={checks[i]}
            onChange={() => set(checks.map((v, j) => (j === i ? !v : v)))}
          />
          {label}
        </label>
      ))}
      <div className="verdict" aria-live="polite">
        <strong>{blocked === -1 ? "Ready for further checks" : "Keep as a proposal"}</strong>
        <p>
          {blocked === -1
            ? "These four checks passed. The full harness also checks scope, dependencies and remote CI."
            : reasons[blocked]}
        </p>
      </div>
    </>
  );
}

export function Inbox() {
  const threads = [
    ["Sam · Mail", "Could you send me the slides?", "Needs reply"],
    ["Mia · Group chat", "I’ll check the dates and get back to you.", "Waiting"],
    ["Kai · Mail", "Thanks, that fixed it.", "Done"],
  ];
  const [active, pick] = useState(0);
  const labels = ["Needs reply", "Waiting", "Done"];
  const [states, update] = useState([0, 1, 2]);
  return (
    <>
      <div className="thread-list">
        {threads.map(([name], i) => (
          <button key={name} aria-pressed={active === i} onClick={() => pick(i)}>
            {name}
            <small>{labels[states[i]]}</small>
          </button>
        ))}
      </div>
      <blockquote>{threads[active][1]}</blockquote>
      <Choice
        label="Mark conversation"
        options={labels}
        index={states[active]}
        onPick={(value) => update(states.map((v, i) => (i === active ? value : v)))}
      />
      <p role="status">
        {states.filter((v) => !v).length} awaiting a reply · {states.filter((v) => v === 1).length} waiting ·{" "}
        {states.filter((v) => v === 2).length} done. Changes stay in this tab.
      </p>
    </>
  );
}

export function Launcher() {
  const [health, change] = useState(0);
  const [named, setNamed] = useState(false);
  return (
    <>
      <Choice
        label="Notes service"
        options={["Healthy", "Unavailable", "Starting"]}
        index={health}
        onPick={change}
      />
      <div className="tool-map">
        {["Files", "Notes"].map((name, i) => (
          <div key={name}>
            <strong>{name}</strong>
            <small>{i ? ["Ready", "Offline", "Pending"][health] : "Ready"}</small>
            <code>{named ? name.toLowerCase() + "_" : ""}search</code>
          </div>
        ))}
      </div>
      <label className="toggle">
        <input type="checkbox" checked={named} onChange={() => setNamed(!named)} /> Give each tool a service
        prefix
      </label>
      <p className="verdict" role="status">
        {health
          ? "Only Files is ready. The registry still lists Notes."
          : named
            ? "Two distinct names. A client can target either service."
            : "Collision. Both services claim search. Which one should a client call?"}
      </p>
    </>
  );
}

const homes = [
  { name: "Westcott", rent: 680, months: [5, 8] },
  { name: "University Hill", rent: 925, months: [6, 8] },
  { name: "South Campus", rent: 790, months: [5, 7] },
];
export function Sublets() {
  const [budget, set] = useState(850);
  const [start, pick] = useState(1);
  const [saved, save] = useState<string[]>([]);
  const matches = homes.filter((h) => h.rent <= budget && h.months[0] <= 5 + start && h.months[1] >= 7 + start);
  return (
    <>
      <Choice options={["May – July", "June – August"]} label="Occupancy" index={start} onPick={pick} />
      <Slider label="Monthly budget" value={budget} min={600} max={1000} step={25} unit=" USD" onChange={set} />
      {matches.map((h) => (
        <div key={h.name} className="offer">
          <div>
            <b>{h.name}</b>
            <p>${h.rent} / month</p>
          </div>
          <button
            aria-pressed={saved.includes(h.name)}
            onClick={() => save(saved.includes(h.name) ? saved.filter((v) => v !== h.name) : [...saved, h.name])}
          >
            {saved.includes(h.name) ? "Saved ✓" : "Save"}
          </button>
        </div>
      ))}
      <p role="status">
        {matches.length
          ? matches.length + (matches.length === 1 ? " match" : " matches")
          : "No full-date matches. Try a higher budget."}{" "}
        · {saved.length} saved in this example
      </p>
    </>
  );
}

export function Forecast() {
  const [rate, setRate] = useState(35);
  const [adjust, setAdjust] = useState(-5);
  function updateRate(next: number) {
    setRate(next);
    setAdjust((current) => Math.max(-next, Math.min(100 - next, current)));
  }
  return (
    <>
      <p>Sample pipeline · $100,000 open. The buyer asks to postpone a decision until next quarter.</p>
      <Slider label="Historical close rate" min={0} max={100} value={rate} onChange={updateRate} unit="%" />
      <Slider
        label="Reviewer adjustment"
        min={-rate}
        max={100 - rate}
        value={adjust}
        onChange={setAdjust}
        unit="k USD"
      />
      <Result
        values={[
          ["Baseline", "$" + rate + "k"],
          ["Reviewed", "$" + (rate + adjust) + "k"],
        ]}
      />
      <button onClick={() => setAdjust(0)}>Use baseline</button>
    </>
  );
}

export function Cohorts() {
  const [filter, set] = useState(0);
  const rows = [
    ["A", "New", 12],
    ["B", "Existing", 42],
    ["C", "New", 8],
    ["D", "Existing", 28],
    ["E", "New", 16],
  ] as const;
  const shown = rows.filter((r) => !filter || r[1] === (filter === 1 ? "New" : "Existing"));
  const total = shown.reduce((sum, r) => sum + r[2], 0);
  return (
    <>
      <Choice label="Customer group" index={filter} onPick={set} options={["All accounts", "New", "Existing"]} />
      <Result
        values={[
          ["Accounts", shown.length],
          ["Hours", total],
          ["Mean per account", (total / shown.length).toFixed(1)],
        ]}
      />
      {shown.map(([id, type, hours]) => (
        <div className="bar-line" key={id}>
          <span>
            {id} · {type}
          </span>
          <i style={{ width: (hours / 42) * 100 + "%" }} />
          <b>{hours} h</b>
        </div>
      ))}
    </>
  );
}

export function FlareNet() {
  const [note, set] = useState(0);
  const messages = [
    ["The community center has room for 30 people.", "30 spaces reported", "Which community center?"],
    [
      "North Hall is the community center I meant.",
      "North Hall · 30 spaces reported",
      "When was the count taken?",
    ],
    [
      "That was yesterday’s count. I haven’t checked today.",
      "North Hall · historical count only",
      "Current availability unknown",
    ],
  ];
  return (
    <>
      <Choice
        label="Read the report"
        options={["First note", "Clarification", "Correction"]}
        index={note}
        onPick={set}
      />
      <blockquote>“{messages[note][0]}”</blockquote>
      <div className="verdict" role="status">
        <strong>{messages[note][1]}</strong>
        <p>{messages[note][2]}</p>
      </div>
      <p>Fictional messages, manually annotated for this article. No report leaves the page.</p>
    </>
  );
}
