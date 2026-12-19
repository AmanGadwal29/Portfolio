import WebDecor from "./WebDecor";

/*
  Static decoration behind a content section: neon divider, red light pool,
  a few neon streaks fanning in from a corner, a faint spider web and an outlined
  watermark word. Nothing here animates, so it is painted once (cheap to scroll).
  `side` is where the light and streaks sit; the web and watermark take the other side.
*/
function Streaks({ flip }) {
  // lines fanning up-and-in from a bottom corner (bundles, like the hero)
  const lines = [];
  let seed = flip ? 29 : 13;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 16; i++) {
    const ang = ((22 + rnd() * 26) * Math.PI) / 180;
    const x = rnd() * 140;
    const y = 600 - rnd() * 120;
    const len = 520 + rnd() * 200;
    lines.push({ x1: x, y1: y, x2: x + Math.cos(ang) * len, y2: y - Math.sin(ang) * len, o: 0.15 + rnd() * 0.45, w: 0.6 + rnd() * 1 });
  }
  return (
    <svg
      viewBox="0 0 600 600"
      className={`absolute bottom-0 h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem] ${flip ? "right-0 -scale-x-100" : "left-0"}`}
      fill="none"
    >
      <defs>
        <linearGradient id={`sg-${flip ? "r" : "l"}`} x1="0" y1="600" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff2a35" />
          <stop offset="1" stopColor="#ff2a35" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((l, i) => (
        <g key={i} stroke={`url(#sg-${flip ? "r" : "l"})`} strokeLinecap="round">
          {/* wide faint stroke = glow, thin stroke = core */}
          <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} strokeWidth={l.w * 5} strokeOpacity={l.o * 0.18} />
          <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} strokeWidth={l.w} strokeOpacity={l.o} />
        </g>
      ))}
    </svg>
  );
}

export default function SectionBackdrop({ side = "right", word }) {
  const right = side === "right";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* neon divider marking the section edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgba(240,40,45,0.10),transparent_70%)]" />

      {/* light pool */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 45% 55% at ${right ? "92%" : "8%"} 70%, rgba(220,20,35,0.16), transparent 70%), radial-gradient(ellipse 35% 40% at ${right ? "15%" : "85%"} 10%, rgba(47,107,255,0.06), transparent 70%)`,
        }}
      />

      <Streaks flip={right} />

      <WebDecor
        className={`absolute top-0 h-[18rem] w-[18rem] text-accent/[0.10] sm:h-[24rem] sm:w-[24rem] ${right ? "left-0" : "right-0 -scale-x-100"}`}
        spokes={9}
        rings={8}
      />

      {word && (
        <p
          className={`absolute top-6 select-none whitespace-nowrap font-display text-[22vw] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.045)] lg:text-[13rem] ${
            right ? "-right-4" : "-left-4"
          }`}
        >
          {word}
        </p>
      )}
    </div>
  );
}
