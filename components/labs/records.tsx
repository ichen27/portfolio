"use client";

import { useState } from "react";
import { Choice, Result, Slider } from "./controls";

export function Benchmark({
  rows,
}: {
  rows: { category: string; tasks: number; attempts: number; solved: number }[];
}) {
  const [index, set] = useState(0);
  const row = rows[index];
  return (
    <>
      <label>
        Task category
        <select value={index} onChange={(e) => set(Number(e.target.value))}>
          {rows.map((r, i) => (
            <option value={i} key={r.category}>
              {r.category}
            </option>
          ))}
        </select>
      </label>
      <div className="trial-grid">
        {Array.from({ length: row.attempts }, (_, i) => (
          <i key={i} data-hit={i < row.solved} />
        ))}
      </div>
      <Result
        values={[
          ["Tasks", row.tasks],
          ["Solved", row.solved],
          ["Unsolved", row.attempts - row.solved],
        ]}
      />
      <p>Each square represents an attempt. Solves are grouped first. Unsolved attempts include timeouts.</p>
    </>
  );
}

type Group = {
  family: string;
  mode: string;
  passed: number;
  runs: number;
  mean_estimated_usd: number;
  mean_seconds: number;
};
export function Routing({ groups }: { groups: Group[] }) {
  const [idx, set] = useState(0);
  const families = Array.from(new Set(groups.map((r) => r.family)));
  const rows = groups.filter((row) => row.family === families[idx]);
  const max = Math.max(...rows.map((row) => row.mean_estimated_usd));
  return (
    <>
      <label>
        Use case
        <select value={idx} onChange={(e) => set(Number(e.target.value))}>
          {families.map((f, i) => (
            <option key={f} value={i}>
              {f.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      {rows.map((r) => (
        <div className="cost-row" key={r.mode}>
          <strong>{r.mode === "hybrid" ? "Decisions + Astra" : r.mode === "astra" ? "Astra" : "Luna"}</strong>
          <small>
            {r.passed}/{r.runs} passed · {r.mean_seconds.toFixed(2)} s · ${r.mean_estimated_usd.toFixed(5)}
          </small>
          <i style={{ width: (100 * r.mean_estimated_usd) / max + "%" }} />
        </div>
      ))}
      <p>Bars compare estimated mean cost per run within this use case. Each mean covers two runs.</p>
    </>
  );
}

type Shape = {
  workflow: string;
  step: number;
  vertices: number;
  edges: number;
  faces: number;
  shells: number;
  volume_error_mm3: number;
  passed: boolean;
};
export function Topology({ rows }: { rows: Shape[] }) {
  const [i, pick] = useState(0);
  const r = rows[i];
  return (
    <>
      <label>
        Comparison
        <select value={i} onChange={(e) => pick(Number(e.target.value))}>
          {rows.map((v, j) => (
            <option value={j} key={j}>
              {j + 1}. {v.workflow.replaceAll("_", " ")} · step {v.step}
            </option>
          ))}
        </select>
      </label>
      <Result
        values={[
          ["Vertices", r.vertices],
          ["Edges", r.edges],
          ["Faces", r.faces],
          ["Shells", r.shells],
        ]}
      />
      <p role="status">
        {r.passed ? "Passed" : "Failed"} · Volume difference {r.volume_error_mm3.toExponential(2)} mm³
      </p>
      <button onClick={() => pick((i + 1) % rows.length)}>Next comparison →</button>
    </>
  );
}

type View = { steps: number; psnr: number; ssim: number };
export function Quality({ rows }: { rows: View[] }) {
  const [index, set] = useState(3);
  const r = rows[index];
  return (
    <>
      <svg
        role="img"
        aria-label="PSNR at four training checkpoints and after cleanup"
        viewBox="0 0 350 106"
        className="quality"
      >
        {rows.map((v, i) => (
          <g key={i} transform={`translate(${i * 70 + 35} 0)`}>
            <rect
              x="-21"
              width="42"
              rx="3"
              fill="currentColor"
              opacity={index === i ? 1 : 0.35}
              height={(v.psnr - 29) * 11}
              y={84 - (v.psnr - 29) * 11}
            />
            <text textAnchor="middle" fontSize={11} fill="var(--ink)" y={78 - (v.psnr - 29) * 11}>
              {v.psnr.toFixed(2)}
            </text>
            <text textAnchor="middle" fontSize={10} fill="var(--muted)" y="99">
              {i === 4 ? "Cleaned" : v.steps / 1000 + "k"}
            </text>
          </g>
        ))}
      </svg>
      <Choice
        options={["4k", "8k", "12k", "16k", "Cleaned"]}
        label="Training checkpoint"
        index={index}
        onPick={set}
      />
      <Result
        values={[
          ["PSNR", r.psnr.toFixed(2) + " dB"],
          ["SSIM", r.ssim.toFixed(4)],
          ["Steps", r.steps],
        ]}
      />
      <p>
        Each bar shows dB above 29 on the same 12 views. Cleanup removes oversized splats without more training.
      </p>
    </>
  );
}

export function Detector({ rows }: { rows: number[][] }) {
  const [epoch, set] = useState(rows.length);
  const [precision, recall, map] = rows[epoch - 1];
  const percent = (v: number) => (v * 100).toFixed(2) + "%";
  return (
    <>
      <Slider label="Training epoch" min={1} max={rows.length} value={epoch} onChange={set} />
      <Result
        values={[
          ["Precision", percent(precision)],
          ["Recall", percent(recall)],
          ["mAP 50–95", percent(map)],
        ]}
      />
      <p>
        Validation metrics from the original YOLO training log. Use the arrow keys to step one epoch at a time.
      </p>
    </>
  );
}
