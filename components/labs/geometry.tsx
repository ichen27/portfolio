"use client";

import { useState } from "react";
import { Slider, Result } from "./controls";

export function Bracket() {
  const [w, set] = useState(100);
  return (
    <>
      <svg
        className="drawing"
        viewBox="-10 -10 160 83"
        aria-label="Three holes in a variable width mounting plate"
        role="img"
      >
        <rect
          width={w}
          height="60"
          rx="1"
          fill="currentColor"
          fillOpacity=".14"
          stroke="currentColor"
          strokeWidth=".6"
        />
        <path d={`M12 48H${w - 12}M${w / 2} 0v60`} stroke="currentColor" strokeDasharray="1 1" strokeWidth=".3" />
        {[
          [12, 48],
          [w - 12, 48],
          [w / 2, 12],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={3} fill="var(--paper)" stroke="currentColor" strokeWidth=".6" />
            <text x={x} y={y + 9} textAnchor="middle" fontSize="4" fill="currentColor">
              x = {x}
            </text>
          </g>
        ))}
        <text x={w / 2} y={69} fontSize="5" textAnchor="middle" fill="currentColor">
          {w} mm
        </text>
      </svg>
      <Slider label="Plate width" min={80} max={140} step={2} value={w} unit=" mm" onChange={set} />
      <Result
        values={[
          ["Right hole", w - 12 + " mm"],
          ["Upper hole", w / 2 + " mm"],
          ["Volume", Math.round((w * 60 - 3 * Math.PI * 9) * 6).toLocaleString("en-US") + " mm³"],
        ]}
      />
      <p>
        Plan view · 60 mm deep · 6 mm thick · three 6 mm holes. The browser computes the ideal volume directly.
      </p>
    </>
  );
}

export function Room() {
  const [angle, rotate] = useState(34);
  const [height, cut] = useState(65);
  const [gap, toggle] = useState(true);
  const theta = (angle * Math.PI) / 180;
  const point = (x: number, y: number, z: number) => {
    const dx = x - 3,
      dy = y - 2;
    return [
      225 + 43 * (dx * Math.cos(theta) - dy * Math.sin(theta)),
      147 + 20 * (dx * Math.sin(theta) + dy * Math.cos(theta)) - 32 * z,
    ];
  };
  const floor = [
    [0, 0],
    [6, 0],
    [6, 4],
    [0, 4],
  ];
  const walls = [
    ...floor.map((p, i) => [p, floor[(i + 1) % 4]]),
    [
      [2, 0],
      [2, 2.5],
    ],
    [
      [2, 3.4],
      [2, 4],
    ],
    [
      [2, 2],
      [gap ? 3.3 : 4.5, 2],
    ],
    [
      [4.5, 2],
      [6, 2],
    ],
  ];
  return (
    <>
      <svg
        className="drawing"
        role="img"
        aria-label={
          gap ? "Room cutaway with a missing partition segment" : "Room cutaway with the partition restored"
        }
        viewBox="0 -30 450 270"
      >
        <polygon points={floor.map(([x, y]) => point(x, y, 0)).join(" ")} fill="#8097b2" opacity=".3" />
        {walls.map(([[x, y], [a, b]], i) => (
          <polygon
            key={i}
            stroke="currentColor"
            fill="currentColor"
            fillOpacity=".18"
            points={[
              point(x, y, 0),
              point(a, b, 0),
              point(a, b, height * 0.025),
              point(x, y, height * 0.025),
            ].join(" ")}
          />
        ))}
        {gap && (
          <path
            d={"M" + point(3.3, 2, 0) + " L" + point(4.5, 2, 0)}
            stroke="#ed9f54"
            strokeWidth="4"
            strokeDasharray="5 3"
          />
        )}
      </svg>
      <Slider label="Orbit" value={angle} min={0} max={360} unit="°" onChange={rotate} />
      <Slider label="Wall height visible" value={height} min={0} max={100} unit="%" onChange={cut} />
      <label className="toggle">
        <input type="checkbox" checked={gap} onChange={() => toggle(!gap)} /> Hide a strip of wall to simulate
        missing geometry
      </label>
      <p role="status">
        {gap
          ? "The dashed line marks an apparent opening. The room has no door there."
          : "With the surface restored, the false doorway disappears."}
      </p>
    </>
  );
}
