import { readFileSync } from "node:fs";
import { demos } from "@/lib/demos";
import { DemoClip } from "./clip";
import type { Work } from "@/lib/work";
import { SliceTour } from "./labs/slice-launcher";
import { Nightshift, Inbox, Launcher, Sublets, Forecast, Cohorts, FlareNet } from "./labs/products";
import { Bracket, Room } from "./labs/geometry";
import { Benchmark, Routing, Topology, Quality, Detector } from "./labs/records";
import benchmark from "@/public/artifacts/handshake-benchmarks.json";
import runtime from "@/public/artifacts/decision-runtime.json";
import geometry from "@/public/artifacts/geometry-validation.json";
import splats from "@/public/artifacts/splat-training.json";

function Experiment({ slug }: { slug: string }) {
  switch (slug) {
    case "slice-os":
      return <SliceTour />;
    case "agent-harnesses":
      return <Nightshift />;
    case "messaging":
      return <Inbox />;
    case "launcher":
      return <Launcher />;
    case "cusesublets":
      return <Sublets />;
    case "cloudflare-metrics":
      return <Cohorts />;
    case "cloudflare-forecasting":
      return <Forecast />;
    case "flarenet":
      return <FlareNet />;
    case "cad-application":
      return <Bracket />;
    case "walkthroughs":
      return <Room />;
    case "handshake-benchmarks":
      return (
        <Benchmark
          rows={[
            {
              category: "All categories",
              tasks: benchmark.tasks,
              attempts: benchmark.attempts,
              solved: benchmark.solved,
            },
            ...benchmark.categories,
          ]}
        />
      );
    case "decision-models":
      return <Routing groups={runtime.groups} />;
    case "cad-kernel":
      return (
        <Topology
          rows={geometry.rows.map(
            ({ workflow, step, vertices, edges, faces, shells, volume_error_mm3, passed }) => ({
              workflow,
              step,
              vertices,
              edges,
              faces,
              shells,
              volume_error_mm3,
              passed,
            }),
          )}
        />
      );
    case "spatial-capture":
      return <Quality rows={[...splats.metrics, { steps: splats.training_steps, ...splats.cleaned_metrics }]} />;
    case "vision-training": {
      const scores = readFileSync("public/artifacts/chess-training.csv", "utf8")
        .trim()
        .split("\n")
        .slice(1)
        .map((line) => {
          const columns = line.split(",").map(Number);
          return [columns[5], columns[6], columns[8]];
        });
      return <Detector rows={scores} />;
    }
    default:
      throw new Error("No experiment for " + slug);
  }
}

export function ProjectDemo({ item }: { item: Work }) {
  const config = demos[item.slug];
  return (
    <section id="demo" tabIndex={-1} aria-label="Project demo">
      {config && (
        <div className="lab">
          <div className="lab-head">
            <h2>{config[1]}</h2>
            <p>{config[2]}</p>
          </div>
          <Experiment slug={item.slug} />
        </div>
      )}
      {!config && item.videos && <DemoClip name={item.videos[0]} />}
      {item.slug === "swingscope" && (
        <a className="flight-launch" href="/showcase/flight/">
          Launch the interactive flight simulator ↗
        </a>
      )}
    </section>
  );
}
