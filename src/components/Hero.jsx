import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowDownTray, HiArrowRight, HiMapPin } from "react-icons/hi2";
import { profile } from "../data/portfolio";
import { ease, SocialIcon } from "./ui";
import SpideyReveal from "./SpideyReveal";

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="text-gradient">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-blink bg-accent align-middle" style={{ height: "0.9em" }} />
    </span>
  );
}

export default function Hero({ ready }) {
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -40]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.2]);

  const show = (d) => ({
    initial: { opacity: 0, y: 40 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay: d, ease },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16 lg:justify-center lg:pb-16 lg:pt-24"
    >
      {/* Full-width Spider-Man scene: above the text on mobile, behind it on desktop */}
      <SpideyReveal
        trackRef={sectionRef}
        ready={ready}
        className="relative order-1 h-[115vw] max-h-[46rem] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-auto lg:max-h-none"
      >
        <div className="absolute bottom-6 left-1/2 z-10 hidden w-[88%] max-w-sm -translate-x-1/2 lg:block lg:bottom-12 lg:left-auto lg:right-10 lg:w-auto lg:translate-x-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.7, ease }}
            className="glass rounded-2xl px-5 py-4 shadow-2xl shadow-black/50"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">Currently</p>
            <p className="mt-1 text-sm font-medium text-zinc-100">
              Full-Stack MERN Developer @ <span className="text-accent">Kumudu Software</span>
            </p>
          </motion.div>
        </div>
      </SpideyReveal>

      <div className="container-x relative z-10 order-2 -mt-16 lg:mt-0">
        <motion.div style={{ y: textY, opacity: fade }} className="max-w-xl lg:max-w-[36rem]">
          <motion.div {...show(0.1)} className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </motion.div>

          <motion.p {...show(0.2)} className="font-mono text-sm text-zinc-400">
            // your friendly neighbourhood developer
          </motion.p>
          <motion.h1
            {...show(0.3)}
            className="mt-3 text-[3.4rem] font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]"
          >
            Aman
            <br />
            <span className="text-zinc-500">Gadwal.</span>
          </motion.h1>

          <motion.p {...show(0.45)} className="mt-6 min-h-[2.2em] font-display text-xl font-medium sm:text-3xl">
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p {...show(0.55)} className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div {...show(0.65)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View my work
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <HiArrowDownTray /> Download CV
            </a>
          </motion.div>

          <motion.div {...show(0.75)} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <HiMapPin className="text-accent" /> {profile.location}
            </span>
            <span className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <SocialIcon k={s.key} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-500 lg:flex"
      >
        Scroll
        <span className="relative h-10 w-[1px] overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
