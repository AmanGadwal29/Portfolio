import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiMagnifyingGlass, HiOutlineArrowDownTray, HiOutlineEnvelope, HiOutlineSquares2X2, HiArrowUpRight,
  HiOutlineHome, HiOutlineUser, HiOutlineCodeBracket, HiOutlineBriefcase, HiOutlineMap, HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { navLinks, profile, projects } from "../data/portfolio";
import { ease } from "./ui";

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const navIcons = {
  home: HiOutlineHome,
  about: HiOutlineUser,
  skills: HiOutlineCodeBracket,
  projects: HiOutlineBriefcase,
  journey: HiOutlineMap,
  contact: HiOutlineChatBubbleLeftRight,
};

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(
    () => [
      ...navLinks.map((l) => ({ group: "Navigate", label: l.label, icon: navIcons[l.id] || HiArrowUpRight, run: () => go(l.id) })),
      ...projects.map((p) => ({ group: "Projects", label: p.title, icon: HiOutlineSquares2X2, run: () => go("projects") })),
      { group: "Actions", label: "Download resume", icon: HiOutlineArrowDownTray, run: () => window.open(profile.resume, "_blank") },
      { group: "Actions", label: "Send an email", icon: HiOutlineEnvelope, run: () => (window.location.href = `mailto:${profile.email}`) },
      ...profile.socials.map((s) => ({ group: "Links", label: `Open ${s.label}`, icon: HiArrowUpRight, run: () => window.open(s.href, "_blank") })),
    ],
    []
  );

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  const run = (item) => {
    onClose();
    setTimeout(item.run, 150);
  };

  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[idx]) run(filtered[idx]);
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.3, ease }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKey}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-2xl backdrop-blur-xl"
            role="dialog"
            aria-label="Quick navigation"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-4">
              <HiMagnifyingGlass className="text-zinc-500" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Jump to a section, project or action…"
                className="w-full bg-transparent py-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">No results</li>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup;
                lastGroup = item.group;
                const Icon = item.icon;
                return (
                  <li key={item.group + item.label}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-600">{item.group}</p>
                    )}
                    <button
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => run(item)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        idx === i ? "bg-accent/10 text-accent" : "text-zinc-300"
                      }`}
                    >
                      <Icon className="shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
