import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HiArrowUpRight, HiXMark, HiCheck } from "react-icons/hi2";
import { projects, projectFilters, sideProjects } from "../data/portfolio";
import { Reveal, SectionHeading, ease, trackSpotlight } from "./ui";
import SectionBackdrop from "./SectionBackdrop";

function matches(p, f) {
  if (f === "all") return true;
  if (f === "independent") return p.independent;
  return p.type.includes(f);
}

function WindowBar({ project }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/5 bg-ink-950/90 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-red-400/70" />
      <span className="h-2 w-2 rounded-full bg-amber-300/70" />
      <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
      <span className="ml-2 truncate font-mono text-[10px] text-zinc-500">{project.id}.app</span>
    </div>
  );
}

function ProjectVisual({ project, large, full }) {
  const Icon = project.icon;

  // Full, uncropped screenshot (modal)
  if (project.img && full) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} p-3 sm:p-5`}>
        <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/60">
          <WindowBar project={project} />
          <img
            src={project.img}
            alt={`${project.title} screenshot`}
            width="1280"
            height="720"
            className="block aspect-video w-full bg-ink-950 object-cover"
          />
        </div>
      </div>
    );
  }

  // Cropped preview in a browser frame (cards)
  if (project.img) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} ${large ? "h-56 sm:h-72" : "h-44"}`}>
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-x-5 bottom-0 top-6 flex flex-col overflow-hidden rounded-t-xl border border-white/10 bg-ink-950 shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:-translate-y-2">
          <WindowBar project={project} />
          <div className="relative flex-1 overflow-hidden">
            <img
              src={project.img}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              width="1280"
              height="720"
              className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/70 to-transparent" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} ${large ? "h-56 sm:h-64" : "h-44"}`}>
      <div className="bg-grid absolute inset-0 opacity-60" />
      {/* mock app window */}
      <div className="absolute inset-x-5 bottom-0 top-6 rounded-t-xl border border-white/10 bg-ink-950/85 transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-300/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-2 truncate font-mono text-[10px] text-zinc-500">{project.id}.app</span>
        </div>
        <div className="flex gap-3 p-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-2xl text-accent">
            <Icon />
          </div>
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
            <div className="h-2 w-2/3 rounded bg-white/[0.07]" />
          </div>
        </div>
        {large && (
          <div className="grid grid-cols-3 gap-2 px-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-12 rounded-lg bg-white/[0.05]" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  const onMove = (e) => {
    trackSpotlight(e);
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * 6);
    ry.set(px * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`spotlight glass group flex cursor-pointer flex-col rounded-3xl p-4 transition-colors hover:border-accent/30 ${
        project.featured ? "md:col-span-2" : ""
      }`}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen(project))}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${project.title}`}
    >
      <ProjectVisual project={project} large={project.featured} />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{project.org}</span>
          {project.featured && (
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              Featured
            </span>
          )}
        </div>
        <div className="mt-2 flex items-start justify-between gap-4">
          <h3 className={`font-semibold leading-tight ${project.featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
            {project.title}
          </h3>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <HiArrowUpRight />
          </span>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">{project.overview}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.slice(0, project.featured ? 7 : 4).map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
          {!project.featured && project.stack.length > 4 && <span className="chip">+{project.stack.length - 4}</span>}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-5 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink-950/80 text-xl text-zinc-300 transition hover:rotate-90 hover:text-accent"
            >
              <HiXMark />
            </button>
            <ProjectVisual project={project} large full />
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-accent">{project.org}</p>
            <h3 className="mt-2 text-3xl font-semibold leading-tight">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-zinc-300">{project.overview}</p>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-widest text-zinc-500">What I built</h4>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-xs text-accent">
                    <HiCheck />
                  </span>
                  {h}
                </motion.li>
              ))}
            </ul>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-widest text-zinc-500">Tech stack</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="chip !text-xs">{s}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const list = useMemo(() => projects.filter((p) => matches(p, filter)), [filter]);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="relative isolate py-16 sm:py-24">
      <SectionBackdrop side="right" word="WORK" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've"
          highlight="built & shipped."
          description="Production systems from my work at Kumudu Software Solutions, and apps I built solo, end to end. Click any card for the full story."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2">
            {projectFilters.map((f) => {
              const count = projects.filter((p) => matches(p, f.key)).length;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    filter === f.key ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {filter === f.key && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {f.label}
                  <span className={`ml-1.5 font-mono text-[10px] ${filter === f.key ? "text-white/70" : "text-zinc-600"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Earlier / side projects */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-2xl font-semibold sm:text-3xl">
              Earlier experiments <span className="text-zinc-500">& side projects</span>
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {sideProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <a
                  href={p.link || undefined}
                  target={p.link ? "_blank" : undefined}
                  rel="noreferrer"
                  onMouseMove={trackSpotlight}
                  className={`spotlight glass group block h-full overflow-hidden rounded-3xl transition-colors hover:border-accent/30 ${
                    p.link ? "" : "cursor-default"
                  }`}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900 to-transparent" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-lg font-semibold">{p.title}</h4>
                      {p.link && (
                        <HiArrowUpRight className="text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}
