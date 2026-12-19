// A spider web drawn as SVG: radial threads plus sagging rings, anchored to a corner.
export default function WebDecor({ className = "", spokes = 9, rings = 7, size = 520 }) {
  const cx = 0;
  const cy = 0;
  const angles = Array.from({ length: spokes }, (_, i) => (Math.PI / 2) * (i / (spokes - 1)));
  const maxR = size * 1.05;

  const threads = angles.map((a, i) => (
    <line key={`s${i}`} x1={cx} y1={cy} x2={cx + Math.cos(a) * maxR} y2={cy + Math.sin(a) * maxR} />
  ));

  const ringPaths = Array.from({ length: rings }, (_, k) => {
    const rad = (size / rings) * (k + 1);
    let d = "";
    angles.forEach((a, i) => {
      const x = cx + Math.cos(a) * rad;
      const y = cy + Math.sin(a) * rad;
      if (i === 0) d += `M${x},${y}`;
      else {
        // sag each segment slightly toward the centre
        const mid = (angles[i - 1] + a) / 2;
        const sag = rad * 0.9;
        d += ` Q${cx + Math.cos(mid) * sag},${cy + Math.sin(mid) * sag} ${x},${y}`;
      }
    });
    return <path key={`r${k}`} d={d} fill="none" />;
  });

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${size} ${size}`}
      className={`pointer-events-none ${className}`}
      stroke="currentColor"
      strokeWidth="1"
    >
      {threads}
      {ringPaths}
    </svg>
  );
}
