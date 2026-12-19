import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineMapPin, HiOutlineLanguage } from "react-icons/hi2";
import { profile } from "../data/portfolio";
import { Reveal, SectionHeading, trackSpotlight } from "./ui";
import SectionBackdrop from "./SectionBackdrop";

function Counter({ value, decimals = 0, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const facts = [
  { icon: HiOutlineBriefcase, label: "Role", value: "Full-Stack MERN Developer, Kumudu Software Solutions" },
  { icon: HiOutlineAcademicCap, label: "Education", value: "B.Tech Electrical Engineering, NIT Hamirpur" },
  { icon: HiOutlineMapPin, label: "Based in", value: "Bengaluru, India" },
  { icon: HiOutlineLanguage, label: "Languages", value: "English, Hindi" },
];

export default function About() {
  return (
    <section id="about" className="relative isolate py-16 sm:py-24">
      <SectionBackdrop side="right" word="ABOUT" />
      <div className="container-x">
        <SectionHeading eyebrow="About me" title="Code that ships," highlight="systems that scale." />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            {profile.summary.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={`leading-relaxed ${i === 0 ? "text-xl text-zinc-200 sm:text-2xl" : "text-base text-zinc-400 sm:text-lg"}`}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div
              onMouseMove={trackSpotlight}
              className="spotlight glass relative overflow-hidden rounded-3xl p-6"
            >
              <ul className="relative space-y-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-lg text-accent">
                      <Icon />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{label}</p>
                      <p className="mt-0.5 text-sm text-zinc-200">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div
                onMouseMove={trackSpotlight}
                className="spotlight glass group h-full rounded-3xl p-6 transition-colors hover:border-accent/30"
              >
                <p className="font-display text-4xl font-bold text-zinc-50 sm:text-5xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm leading-snug text-zinc-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
