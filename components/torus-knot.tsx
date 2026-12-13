// Rotate and scale one closed trefoil curve to make a small line engraving.
const points = Array.from({ length: 192 }, (_, i) => {
  const t = i * Math.PI / 96;
  const x = Math.sin(t) + 2 * Math.sin(2 * t);
  const y = Math.cos(t) - 2 * Math.cos(2 * t);
  return `${(32 * x).toFixed(2)},${(32 * y).toFixed(2)}`;
});

export function TorusKnot() {
  return (
    <svg aria-hidden="true" viewBox="-102 -93 204 198" className="knot" stroke="currentColor" strokeWidth=".96" fill="none">
      <defs><path id="trefoil" d={`M${points.join(" ")}Z`} /></defs>
      {Array.from({ length: 24 }, (_, i) => (
        <use key={i} href="#trefoil" transform={`rotate(${i * 1.4 - 21}) scale(${1 - i * 0.011})`} />
      ))}
    </svg>
  );
}
