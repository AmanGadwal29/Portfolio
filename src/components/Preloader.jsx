import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ease } from "./ui";

const letters = "AMAN GADWAL".split("");

// Timing (seconds). App.jsx hides the preloader at 3200ms; keep in sync.
const START = 0.3;
const STAGGER = 0.13;
const LETTER = 0.9;
const NAME_DONE = START + (letters.length - 1) * STAGGER + LETTER; // ≈ 2.5s

export default function Preloader() {
  const rowRef = useRef(null);
  const [stops, setStops] = useState(null);

  // Measure where each letter ends so the caret can "write" along with them.
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const spans = [...row.querySelectorAll("[data-l]")];
    setStops(spans.map((s) => s.offsetLeft + s.offsetWidth));
  }, []);

  const caretX = stops ? [0, ...stops] : [0];
  const caretTimes = caretX.map((_, i) => (i === 0 ? 0 : (i * STAGGER + 0.25) / (letters.length * STAGGER + 0.25)));

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* faint red glow behind the name */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
        <motion.div
          className="h-64 w-[36rem] max-w-[90vw] rounded-full bg-[radial-gradient(closest-side,rgba(240,40,45,0.2),transparent)]"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease }}
        />
      </div>

      <motion.div
        className="relative flex flex-col items-center gap-6"
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4 }}
      >
        <div
          ref={rowRef}
          className="relative flex items-center font-display text-3xl font-semibold tracking-[0.3em] text-zinc-50 sm:text-5xl"
        >
          {letters.map((l, i) => (
            <motion.span
              key={i}
              data-l
              initial={{ opacity: 0, y: 14, filter: "blur(8px)", color: "#ff4448", textShadow: "0 0 22px rgba(240,40,45,0.9)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", color: "#fafafa", textShadow: "0 0 0px rgba(240,40,45,0)" }}
              transition={{
                duration: LETTER,
                delay: START + i * STAGGER,
                ease,
                color: { duration: LETTER * 1.4, delay: START + i * STAGGER + 0.25 },
                textShadow: { duration: LETTER * 1.4, delay: START + i * STAGGER + 0.25 },
              }}
              className={l === " " ? "w-4 sm:w-6" : ""}
            >
              {l}
            </motion.span>
          ))}

          {/* caret that travels with the writing, then blinks and fades */}
          {stops && (
            <motion.span
              aria-hidden
              className="absolute left-0 top-1/2 -mt-[0.475em] h-[0.95em] w-[3px] rounded-full bg-accent shadow-[0_0_12px_rgba(240,40,45,0.9)]"
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: caretX, opacity: [0, 1, 1, 0.2, 1, 0.2, 1, 0] }}
              transition={{
                x: { duration: letters.length * STAGGER + 0.25, delay: START, times: caretTimes, ease: "easeOut" },
                opacity: { duration: NAME_DONE + 0.6, times: [0, 0.1, 0.62, 0.7, 0.78, 0.86, 0.94, 1], ease: "linear" },
              }}
            />
          )}
        </div>

        <div className="h-px w-56 overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-deep via-accent to-accent-soft"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            transition={{ duration: NAME_DONE, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>

        <motion.p
          className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: NAME_DONE - 0.3, ease }}
        >
          Full-Stack <span className="text-accent">MERN</span> Developer
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
