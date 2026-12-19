import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineCommandLine } from "react-icons/hi2";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";
import { ease } from "./ui";

const ids = navLinks.map((l) => l.id);

export default function Navbar({ onOpenPalette }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-x pt-4">
        <nav
          className={`flex items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
            scrolled ? "glass !bg-[#0c0c11]/70 backdrop-blur-md shadow-2xl shadow-black/40" : "border border-transparent"
          }`}
        >
          <a href="#home" className="group flex items-center gap-2.5 pl-1" aria-label="Home">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep font-display text-sm font-bold text-white">
              AG
            </span>
            <span className="hidden font-display text-sm font-semibold text-zinc-100 sm:block">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active === l.id ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-accent/40 hover:text-zinc-100 md:inline-flex"
              aria-label="Open quick navigation"
            >
              <HiOutlineCommandLine className="text-base" />
              <kbd className="font-mono">Ctrl K</kbd>
            </button>
            <a href="#contact" className="btn-primary hidden !py-2 !px-4 sm:inline-flex">
              Hire me
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span
                className={`absolute h-px w-4 bg-zinc-100 transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-zinc-100 transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 -z-10 flex flex-col justify-center bg-ink-950/95 px-8 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 font-display text-5xl font-semibold ${
                      active === l.id ? "text-accent" : "text-zinc-200"
                    }`}
                  >
                    <span className="font-mono text-sm text-zinc-500">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={profile.resume} download className="btn-primary mt-12 self-start">
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
