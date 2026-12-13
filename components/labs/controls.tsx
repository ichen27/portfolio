"use client";

export function Choice({
  label,
  options,
  index,
  onPick,
}: {
  label: string;
  options: string[];
  index: number;
  onPick: (index: number) => void;
}) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((o, i) => (
        <button key={o} aria-pressed={index === i} onClick={() => onPick(i)}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="slider">
      <span>
        {label}
        <b>
          {value}
          {unit}
        </b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}

export function Result({ values }: { values: [string, string | number][] }) {
  return (
    <dl className="lab-results" aria-live="polite">
      {values.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
