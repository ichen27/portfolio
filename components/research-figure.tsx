import { readFileSync } from "node:fs";
import methods from "@/public/artifacts/handshake-methods.json";
import runtime from "@/public/artifacts/decision-runtime.json";
import splats from "@/public/artifacts/splat-training.json";
import { flightRows } from "@/lib/showcase";
import pickups from "@/public/showcase/pickups.json";
import type { Work } from "@/lib/work";

function Attempts({ result }: { result: { solved: number; total: number } }) {
  return (
    <span className="attempts">
      <span className="dots" aria-hidden="true">
        {Array.from({ length: result.total }, (_, i) => (
          <i key={i} className={i < result.solved ? "solved" : ""} />
        ))}
      </span>
      <span>{result.solved}/{result.total}</span>
    </span>
  );
}

function AgentTrials() {
  const labels: Record<string, string> = {
    M1: "Finite rules", M2: "CAD conventions", M3: "Competing evidence", M4: "Archive inference",
  };
  return (
    <table className="chart trials">
      <caption>Local trials · solved / attempted</caption>
      <thead><tr><th scope="col">Task</th><th scope="col">Original</th><th scope="col">Revised</th></tr></thead>
      <tbody>
        {methods.rows.map(row => (
          <tr key={row.id}>
            <th scope="row">{labels[row.id] ?? row.label}</th>
            <td><Attempts result={row.before} /></td>
            <td><Attempts result={row.after} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ModelCost() {
  const max = Math.max(...runtime.totals.map(row => row.estimatedUsd));
  const labels: Record<string, string> = { astra: "Astra", luna: "Luna", hybrid: "Decisions + Astra" };
  return (
    <table className="chart costs">
      <caption>Estimated cost · 20 runs per model</caption>
      <thead><tr><th scope="col">Model</th><th scope="col">Passed</th><th scope="col">Total (USD)</th></tr></thead>
      <tbody>
        {runtime.totals.map(row => (
          <tr key={row.mode}>
            <th scope="row">{labels[row.mode]}</th>
            <td>{row.passed}/{row.runs}</td>
            <td><span className="cost-bar" style={{width: `${100 * row.estimatedUsd / max}%`}}/>${row.estimatedUsd.toFixed(4)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ImageQuality() {
  const checkpoints = [
    ...splats.metrics.map(m => ({ label: m.steps.toLocaleString("en-US") + " steps", ...m })),
    { label: "After cleanup", ...splats.cleaned_metrics },
  ];
  return (
    <table className="chart">
      <caption>Image quality · 12 synthetic views</caption>
      <thead><tr><th scope="col">Checkpoint</th><th scope="col">PSNR (dB)</th><th scope="col">SSIM</th></tr></thead>
      <tbody>
        {checkpoints.map(row => (
          <tr key={row.label}><th scope="row">{row.label}</th><td>{row.psnr.toFixed(2)}</td><td>{row.ssim.toFixed(4)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

function TrainingCurve() {
  const [header, ...epochs] = readFileSync("public/artifacts/chess-training.csv", "utf8").trim().split(/\r?\n/);
  const column = header.split(",").indexOf("metrics/mAP50-95(B)");
  const values = epochs.map(row => Number(row.split(",")[column]));
  const points = values.map((v, i) => `${i * 300 / (values.length - 1)},${100 - v * 100}`).join(" ");
  return (
    <figure className="curve">
      <figcaption>Validation mAP@50–95</figcaption>
      <svg viewBox="-46 -12 352 138" role="img" aria-label={`Validation mAP increased from ${(values[0]*100).toFixed(2)}% to ${(values.at(-1)!*100).toFixed(2)}% over ${values.length} epochs.`}>
        {[0, 50, 100].map(y => <g key={y}>
          <line x2="300" y1={y} y2={y} stroke="var(--line)" />
          <text x="-9" y={y + 4} textAnchor="end">{100 - y}%</text>
        </g>)}
        <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <text y="121">Epoch 1</text>
        <text y="121" x="300" textAnchor="end">Epoch {values.length}</text>
      </svg>
    </figure>
  );
}

export function ResearchFigure({ item }: { item: Work }) {
  switch (item.slug) {
    case "understudy": return <table className="chart">
      <caption>Physical arm · recorded attempts</caption>
      <thead><tr><th scope="col">Input</th><th scope="col">Lifted and held</th></tr></thead>
      <tbody>{pickups.hardware.map(r=><tr key={r.mode}>
        <th scope="row">{r.mode}</th><td><Attempts result={{solved:r.held, total:r.attempts}} /></td>
      </tr>)}</tbody>
    </table>;
    case "swingscope": return <figure className="flight-chart">
      <figcaption>Mean carry error · yards, lower is better</figcaption>
      {flightRows.map(({label,data})=><div key={label}>
        <span>{label}</span><span aria-hidden><i style={{width: data.carry_yd.mean_abs / 8 * 100 + "%"}} /></span>
        <strong>{data.carry_yd.mean_abs.toFixed(2)}</strong>
      </div>)}
    </figure>;
    case "handshake-benchmarks": return <AgentTrials />;
    case "decision-models": return <ModelCost />;
    case "spatial-capture": return <ImageQuality />;
    case "vision-training": return <TrainingCurve />;
    default: return item.image && (
      <a href={item.image.src}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} />
      </a>
    );
  }
}
