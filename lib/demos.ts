export const demos: Record<string, [string, string, string]> = {
  "slice-os": [
    "Try the launcher",
    "App launcher · interactive demo",
    "Search for an app, open a tile or try creating your own. This sample workspace runs in your browser and uses fictional data.",
  ],
  "agent-harnesses": [
    "Try the checks",
    "Interactive example · fictional patch",
    "Change the evidence for one bug fix. The decision uses four of Nightshift’s checks.",
  ],
  "handshake-benchmarks": [
    "Explore results",
    "Recorded data · 17 tasks",
    "Filter 85 official attempts by problem category. These runs are separate from the local revisions below.",
  ],
  "decision-models": [
    "Compare runs",
    "Recorded data · 60 runs",
    "Compare three policies on the same task. Each selection shows the mean elapsed time and estimated cost.",
  ],
  "cad-application": [
    "Edit a plate",
    "Interactive drawing · bracket example",
    "Adjust the width and watch the hole centers follow their constraints. The Rust engine runs separately.",
  ],
  "cad-kernel": [
    "Inspect results",
    "Recorded data · 54 comparisons",
    "Choose a workflow to see the topology and volume error recorded against Open CASCADE.",
  ],
  "spatial-capture": [
    "Explore training",
    "Recorded data · 12 views",
    "Compare training checkpoints with the final cleanup pass.",
  ],
  "vision-training": [
    "Explore training",
    "Recorded data · 61 epochs",
    "Inspect the chess detector’s validation scores. The separate checkers video documents earlier hardware.",
  ],
  walkthroughs: [
    "Explore a room",
    "Interactive model · synthetic room",
    "Rotate the cutaway, lower the walls and inspect the gap in the partition.",
  ],
  messaging: [
    "Try the inbox",
    "Interactive example · fictional messages",
    "Classify a thread, switch conversations and return to see your review state.",
  ],
  launcher: [
    "Try discovery",
    "Interactive example · sample services",
    "See how availability and naming change the tools a client can use.",
  ],
  cusesublets: [
    "Find a match",
    "Interactive example · fictional listings",
    "Change dates and rent to find a full-term match. These listings are illustrative.",
  ],
  "cloudflare-forecasting": [
    "Try a forecast",
    "Interactive example · fictional figures",
    "Adjust a simplified baseline and see how the reviewer’s judgment changes the forecast.",
  ],
  "cloudflare-metrics": [
    "Filter accounts",
    "Interactive example · fictional figures",
    "Inspect a cohort and trace the mean back to the accounts behind it.",
  ],
  flarenet: [
    "Walk through a report",
    "Concept walkthrough · fictional example",
    "Follow a report as new context arrives. This illustration was made for the article.",
  ],
};
export function demoLabel(slug: string) {
  return demos[slug]?.[0] ?? "Watch demo";
}
