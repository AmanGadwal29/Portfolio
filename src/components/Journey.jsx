import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineCodeBracket } from "react-icons/hi2";
import { journey } from "../data/portfolio";
import { Reveal, SectionHeading, trackSpotlight } from "./ui";
import SectionBackdrop from "./SectionBackdrop";

const kindIcon = {
  work: HiOutlineBriefcase,
  training: HiOutlineCodeBracket,
  education: HiOutlineAcademicCap,
};

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="journey" className="relative isolate py-16 sm:py-24">
      <SectionBackdrop side="left" word="JOURNEY" />
      <div className="container-x">
        <SectionHeading eyebrow="Journey" title="Experience &" highlight="education." />

        <div ref={ref} className="relative">
          {/* timeline rail */}
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-accent via-accent-deep to-web md:left-1/2"
          />

          <div className="space-y-14">
            {journey.map((item, i) => {
              const Icon = kindIcon[item.kind];
              const right = i % 2 === 1;
              return (
                <div key={item.title} className="relative grid md:grid-cols-2 md:gap-16">
                  <motion.div
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, margin: "-60px" }}
                    className="absolute left-0 top-1 z-10 h-10 w-10 md:left-1/2 md:-ml-5"
                  >
                    <motion.div
                      variants={{ hidden: { scale: 0 }, shown: { scale: 1 } }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-ink-900 text-accent shadow-[0_0_30px_-5px_rgba(240,40,45,0.6)]"
                    >
                      <Icon />
                    </motion.div>
                  </motion.div>

                  <div className={`pl-16 md:pl-0 ${right ? "md:col-start-2" : "md:pr-4 md:text-right"}`}>
                    <Reveal y={20}>
                      <p className="font-mono text-xs uppercase tracking-widest text-accent">{item.period}</p>
                    </Reveal>
                  </div>

                  <div className={`mt-3 pl-16 md:mt-0 md:pl-0 ${right ? "md:col-start-1 md:row-start-1 md:pr-4" : "md:col-start-2"}`}>
                    <Reveal delay={0.08}>
                      <div onMouseMove={trackSpotlight} className="spotlight glass rounded-3xl p-6 transition-colors hover:border-accent/30">
                        <h3 className="text-xl font-semibold sm:text-2xl">{item.title}</h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          {item.org} <span className="text-zinc-600">·</span> {item.place}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {item.points.map((pt, j) => (
                            <li key={j} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <span key={t} className="chip">{t}</span>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
