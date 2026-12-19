import { marqueeTech } from "../data/portfolio";

const words = ["React.js", "Node.js", "Express.js", "MySQL", "MongoDB", "Capacitor", "Gemini API", "REST APIs"];

export default function Marquee() {
  const row = [...words, ...words];
  const icons = [...marqueeTech, ...marqueeTech];
  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-semibold text-zinc-600 sm:text-3xl">
              {w}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 [animation-direction:reverse] [animation-duration:55s]">
          {icons.map((Icon, i) => (
            <Icon key={i} className="text-3xl text-zinc-600 transition-colors hover:text-accent" />
          ))}
        </div>
      </div>
    </div>
  );
}
