"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Plus, Search } from "lucide-react";
import { Choice } from "./controls";
import styles from "./slice-launcher.module.css";

type Screen = [label: string, image: string, caption: string];
type Tile = {
  name: string;
  icon: string;
  color: string;
  description: string;
  owned?: boolean;
  firm?: boolean;
  screens: Screen[];
};

const apps: Tile[] = [
  {
    name: "Interview Scheduling",
    icon: "IS",
    color: "#435197",
    description: "Review interview times and candidate replies.",
    screens: [
      [
        "Review",
        "scheduling",
        "A coordinator can check the suggested slot against the candidate’s original words before approving a booking.",
      ],
    ],
  },
  {
    name: "Rate card",
    icon: "RC",
    color: "#90415b",
    owned: true,
    description: "Preview a change to a project’s day rates.",
    screens: [
      ["Live", "slice/workspace-desktop", "This example app is live. Its owner can still keep it private."],
      [
        "Preview",
        "slice/workspace-saved-desktop",
        "The editor sees version 2 beside the code. Viewers still see version 1.",
      ],
      [
        "History",
        "slice/history-desktop",
        "Each release is saved. The owner can open a prior version and make it live again.",
      ],
    ],
  },
  {
    name: "Slice Wiki",
    icon: "SW",
    color: "#31614f",
    firm: true,
    description: "Find recruiting guides, rubrics and team notes.",
    screens: [
      [
        "Search",
        "search-desktop",
        "A search for “rubric” returns the interview guide alongside the rubric itself.",
      ],
      [
        "Read",
        "page-desktop",
        "The interview guide links to the scoring rubric and training notes. Backlinks show where else this page is used.",
      ],
      ["History", "history-desktop", "A consultant can see who edited the guide and when."],
      ["Connections", "wiki", "The graph shows how notes connect through a shared page."],
    ],
  },
  {
    name: "Team hours",
    icon: "TH",
    color: "#955222",
    owned: true,
    description: "Manage access to the team’s time log.",
    screens: [
      [
        "Share",
        "slice/share-roles-desktop",
        "The owner shares a private app with a teammate as an editor. They can now update it together.",
      ],
    ],
  },
];

const tabs = ["All apps", "Your apps", "Slice apps", "Shared with you"];
const inTab = (app: Tile, index: number) => [true, app.owned, app.firm, !app.owned && !app.firm][index];

function Capture({ screen }: { screen: Screen }) {
  const [, file, caption] = screen;
  return (
    <>
      <a className="tour-image" href={`/showcase/${file}.png`} aria-label="Enlarge screenshot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/showcase/${file}.png`} alt={caption} />
      </a>
      <p aria-live="polite">{caption}</p>
    </>
  );
}

const draft: Screen = [
  "Draft",
  "slice/workspace-blank-desktop",
  "In Slice OS the owner gives their agent the project ID and builder guide. For this demo, try a ready-made event check-in app.",
];

export function SliceTour() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState<Tile | "draft" | "event" | null>(null);
  const [screen, setScreen] = useState(0);
  const [published, publish] = useState(false);
  const [shared, share] = useState(false);
  const [count, checkIn] = useState(0);
  const [title, rename] = useState("Event sign-in");
  const heading = useRef<HTMLDivElement>(null);
  const event: Tile = {
    name: title.trim() || "Event sign-in",
    icon: "ES",
    color: "#614489",
    description: "Count guests at a team event.",
    owned: true,
    firm: shared,
    screens: [],
  };
  const catalog = published ? [event, ...apps] : apps;
  const matches = catalog.filter((app) =>
    (app.name + " " + app.description).toLowerCase().includes(query.trim().toLowerCase()),
  );
  const shown = matches.filter((app) => inTab(app, tab));
  function open(app: typeof current) {
    setCurrent(app);
    setScreen(0);
  }
  // Move focus once the new view exists, before a visitor can start typing.
  const previous = useRef(current);
  useLayoutEffect(() => {
    if (previous.current === current) return;
    previous.current = current;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [current]);
  function resetFilters() {
    setTab(0);
    setQuery("");
  }
  function reset() {
    resetFilters();
    publish(false);
    share(false);
    rename("Event sign-in");
    checkIn(0);
    open(null);
  }
  const name = current === "draft" ? "New app" : current === "event" ? event.name : current?.name;
  return (
    <>
      <div
        className={styles.launcher}
        ref={heading}
        tabIndex={-1}
        role="group"
        aria-label={name || "Slice OS app launcher"}
      >
        {current === null ? (
          <>
            <div className={styles.header}>
              <strong>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/showcase/slice/slice-mark.png" width="23" height="25" alt="" /> SLICE OS
              </strong>
              <button className={styles.primary} onClick={() => open(published ? "event" : "draft")}>
                {!published && <Plus size={16} />}
                {published ? "My new app" : "New app"}
              </button>
            </div>
            <label className={styles.search}>
              <Search size={17} />
              <input
                type="search"
                aria-label="Search apps"
                placeholder="Search apps"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className={styles.tabs} role="group" aria-label="App access">
              {tabs.map((label, i) => (
                <button key={label} aria-pressed={i === tab} onClick={() => setTab(i)}>
                  {label} <span>{matches.filter((app) => inTab(app, i)).length}</span>
                </button>
              ))}
            </div>
            <div className={styles.tiles}>
              {shown.map((app) => (
                <button key={app.icon} onClick={() => open(app === event ? "event" : app)}>
                  <span className={styles.icon} style={{ background: app.color }}>
                    {app.icon}
                  </span>
                  <ArrowUpRight size={16} />
                  <b>{app.name}</b>
                  <span>{app.description}</span>
                </button>
              ))}
            </div>
            {!shown.length && (
              <div className={styles.empty} role="status">
                No apps match in this view. <button onClick={resetFilters}>Show all apps</button>
              </div>
            )}
          </>
        ) : (
          <div className={styles.workspace}>
            <div className={styles.header}>
              <button onClick={() => open(null)}>
                <ArrowLeft size={15} /> Launcher
              </button>
              <strong>{name}</strong>
            </div>
            {current === "draft" ? (
              <>
                <Capture screen={draft} />
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    open("event");
                  }}
                >
                  <label>
                    App name
                    <input maxLength={36} value={title} onChange={(e) => rename(e.target.value)} />
                  </label>
                  <button className={styles.primary}>Preview sample app</button>
                </form>
              </>
            ) : current === "event" ? (
              <>
                <p role="status">
                  {!published
                    ? "Private preview · Try the counter before you publish."
                    : shared
                      ? "Shared with the firm · Find this under Slice apps."
                      : "Live and private · Only you can open it under Your apps."}
                </p>
                <div className={styles.counter}>
                  <strong aria-live="polite">
                    {count} {count === 1 ? "guest" : "guests"}
                  </strong>
                  <button onClick={() => checkIn((n) => n + 1)}>Check in a guest</button>
                </div>
                {!published ? (
                  <button
                    className={styles.primary}
                    onClick={() => {
                      resetFilters();
                      publish(true);
                    }}
                  >
                    Make it live in demo
                  </button>
                ) : (
                  <button
                    className={styles.primary}
                    onClick={() => {
                      resetFilters();
                      share(!shared);
                    }}
                  >
                    {shared ? "Make private" : "Share with Slice"}
                  </button>
                )}
                <p>Simulation only. The app and guest count disappear on reload.</p>
              </>
            ) : (
              <>
                {current.screens.length > 1 && (
                  <Choice
                    label="App screens"
                    index={screen}
                    options={current.screens.map((s) => s[0])}
                    onPick={setScreen}
                  />
                )}
                <Capture screen={current.screens[screen]} />
              </>
            )}
          </div>
        )}
      </div>
      <div className={styles.caption}>
        <a href="/showcase/slice/tabs-desktop.png">View the original launcher screenshot ↗</a>
        {(published || current === "event" || current === "draft") && <button onClick={reset}>Reset demo</button>}
      </div>
    </>
  );
}
