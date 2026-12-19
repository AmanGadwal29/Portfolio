import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups } from "../data/portfolio";
import { Reveal, SectionHeading, ease, trackSpotlight } from "./ui";
import SectionBackdrop from "./SectionBackdrop";

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  return (
    <section id="skills" className="relative isolate py-16 sm:py-24">
      <SectionBackdrop side="left" word="STACK" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Toolkit"
          title="The stack I"
          highlight="build with."
          description="From pixel-level React components to database schemas, JWT auth and AI integrations: one developer, the whole request lifecycle."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <Reveal>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {skillGroups.map((g, i) => (
                <button
                  key={g.title}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 rounded-2xl px-5 py-4 text-left text-sm font-medium transition-colors ${
                    active === i ? "text-zinc-50" : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {active === i && (
                    <motion.span
                      layoutId="skill-tab"
                      className="glass absolute inset-0 -z-10 rounded-2xl !border-accent/30"
                      transition={{ type: "spring", stiffness: 350, damping: 32 }}
                    />
                  )}
                  <span className="mr-3 font-mono text-xs text-accent">0{i + 1}</span>
                  {g.title}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div onMouseMove={trackSpotlight} className="spotlight glass min-h-[22rem] rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <h3 className="text-2xl font-semibold">{group.title}</h3>
                  <p className="mt-2 max-w-lg text-zinc-400">{group.blurb}</p>
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {group.items.map(({ name, icon: Icon, color }, i) => (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04, duration: 0.4, ease }}
                        whileHover={{ y: -4 }}
                        className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-ink-900/60 p-4 transition-colors hover:border-white/20"
                      >
                        <span
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-xl transition-transform duration-300 group-hover:scale-110"
                          style={{ color }}
                        >
                          <Icon />
                        </span>
                        <span className="text-sm font-medium text-zinc-200">{name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 font-mono text-xs text-zinc-500">
            Core CS: Data Structures &amp; Algorithms · Object-Oriented Programming
          </p>
        </Reveal>
      </div>
    </section>
  );
}
