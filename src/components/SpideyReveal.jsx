import { memo, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GiSpiderWeb } from "react-icons/gi";
import { profile } from "../data/portfolio";

/*
  Hero scene: black backdrop with red neon streaks, Spider-Man on top, Aman's
  photo underneath, revealed through a soft circle that follows the cursor.

  Performance notes (keep it this way):
  - Colour grade, lighting and the red rim glow are baked into spidey-lit.png and
    aman-lit.png (no live CSS filters, blend modes or masks per frame).
  - Neon streaks are drawn once onto a <canvas>; only its opacity pulses.
  - The reveal circle is a statically masked window that moves with transforms,
    so cursor movement never triggers a repaint.

  Both images are the same pose and size (1044x1280), so they share one "stage".
*/
const SRC_W = 1044;
const SRC_H = 1280;
const RATIO = SRC_W / SRC_H;
// Zoom: which rows of the source images fill the hero's height (head top to upper shoulders)
const VIEW = { top: 60, bottom: 1000 };

function useStage(ref) {
  const [box, setBox] = useState({ w: 0, h: 0, desktop: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      const h = Math.round(e.contentRect.height);
      setBox((b) => (b.w === w && b.h === h ? b : { w, h, desktop: window.innerWidth >= 1024 }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  const { w, h, desktop } = box;
  const stageH = h * (SRC_H / (VIEW.bottom - VIEW.top));
  const stageW = stageH * RATIO;
  const centerX = desktop ? w * 0.7 : w / 2;
  const top = -(VIEW.top / SRC_H) * stageH;
  return { ...box, stageW, stageH, left: centerX - stageW / 2, top, centerX };
}

/* Neon streaks: bundles of thin lines fanning up and out from behind the shoulders.
   Drawn once per size onto a canvas (glow via shadowBlur), never redrawn per frame. */
const NeonStreaks = memo(function NeonStreaks({ w, h, cx }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";

    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const len = Math.hypot(w, h) * 1.3;
    const grad = ctx.createRadialGradient(cx, h * 0.7, 0, cx, h * 0.7, Math.max(w, h));
    grad.addColorStop(0, "rgba(255,42,53,1)");
    grad.addColorStop(0.55, "rgba(224,0,18,0.85)");
    grad.addColorStop(1, "rgba(138,0,8,0.35)");
    ctx.strokeStyle = grad;
    ctx.shadowColor = "rgba(255,20,30,0.9)";

    for (const side of [-1, 1]) {
      for (let k = 0; k < 110; k++) {
        const ang = ((24 + rnd() * 20) * Math.PI) / 180;
        const sx = cx + side * w * (0.02 + rnd() * 0.06);
        const sy = h * (0.25 + rnd() * 1.05);
        const bright = rnd();
        ctx.globalAlpha = bright > 0.88 ? 0.95 : 0.1 + rnd() * 0.45;
        ctx.lineWidth = bright > 0.88 ? 2 : 0.5 + rnd() * 1.1;
        ctx.shadowBlur = bright > 0.88 ? 14 : 6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + side * Math.cos(ang) * len, sy - Math.sin(ang) * len);
        ctx.stroke();
      }
    }
  }, [w, h, cx]);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const io = new IntersectionObserver(([e]) => {
      canvas.style.animationPlayState = e.isIntersecting ? "running" : "paused";
    });
    io.observe(canvas);
    return () => io.disconnect();
  }, []);
  return <canvas ref={ref} aria-hidden className="neon-pulse absolute inset-0 h-full w-full" />;
});

export default function SpideyReveal({ trackRef, ready, className = "", children }) {
  const ref = useRef(null);
  const stage = useStage(ref);
  const R = Math.max(80, stage.stageW * 0.27);
  const D = R * 2;
  const [active, setActive] = useState(false);

  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const sx = useSpring(mx, { stiffness: 260, damping: 30 });
  const sy = useSpring(my, { stiffness: 260, damping: 30 });
  const r = useMotionValue(0);
  const s = useSpring(r, { stiffness: 140, damping: 20 });

  // window position (top-left of the circle) and the inverse offset for the photo inside it
  const wx = useTransform(sx, (v) => v - R);
  const wy = useTransform(sy, (v) => v - R);
  const ix = useTransform(sx, (v) => R - v);
  const iy = useTransform(sy, (v) => R - v);
  const inv = useTransform(s, (v) => (v > 0.001 ? 1 / v : 1));
  const opacity = useTransform(s, [0, 0.15], [0, 1]);
  const gx = useTransform(sx, (v) => v - R * 1.3);
  const gy = useTransform(sy, (v) => v - R * 1.3);

  useEffect(() => {
    const target = trackRef?.current || ref.current;
    if (!target) return;
    let open = false;
    let rect = null;

    const onLeave = () => {
      rect = null;
      if (!open) return;
      open = false;
      r.set(0);
      setActive(false);
    };
    const onMove = (e) => {
      rect = rect || ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return onLeave();
      mx.set(x);
      my.set(y);
      if (!open) {
        // grow out of the exact point where the cursor arrived
        sx.jump(x);
        sy.jump(y);
        r.set(1);
        open = true;
        setActive(true);
      }
    };
    const resetRect = () => (rect = null);

    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerdown", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave);
    target.addEventListener("pointercancel", onLeave);
    window.addEventListener("scroll", resetRect, { passive: true });
    window.addEventListener("resize", resetRect);
    return () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerdown", onMove);
      target.removeEventListener("pointerleave", onLeave);
      target.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("scroll", resetRect);
      window.removeEventListener("resize", resetRect);
    };
  }, [trackRef, mx, my, sx, sy, r]);

  const stageStyle = { left: stage.left, top: stage.top, width: stage.stageW, height: stage.stageH };
  const softCircle = "radial-gradient(circle closest-side, #000 55%, rgba(0,0,0,0.75) 82%, transparent 100%)";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={ready ? { opacity: 1 } : {}}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`spidey-fade select-none overflow-hidden bg-black ${className}`}
      style={{ touchAction: "pan-y" }}
    >
      {stage.w > 0 && (
        <>
          <NeonStreaks w={stage.w} h={stage.h} cx={stage.centerX} />
          {/* darker core behind the head so the silhouette pops */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse ${stage.stageW * 0.42}px ${stage.h * 0.6}px at ${stage.centerX}px 40%, rgba(0,0,0,0.85), rgba(0,0,0,0.35) 60%, transparent 100%)`,
            }}
          />

          {/* Outlined name behind Spider-Man (same style as the footer watermark) */}
          <div
            aria-hidden
            className="pointer-events-none absolute whitespace-nowrap font-display font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.16)]"
            style={{
              left: stage.w / 2,
              top: stage.h * 0.36,
              fontSize: Math.min(stage.w * (stage.centerX === stage.w / 2 ? 0.34 : 0.24), stage.h * 0.55),
              transform: "translate(-50%, -50%)",
            }}
          >
            AMAN
          </div>

          {/* Spider-Man (grade + lighting + rim glow baked in) */}
          <img src={profile.mask} alt="Spider-Man" draggable={false} decoding="async" className="absolute max-w-none" style={stageStyle} />

          {/* Reveal window: soft circle, moved and scaled with transforms only */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 overflow-hidden will-change-transform"
            style={{
              x: wx,
              y: wy,
              scale: s,
              opacity,
              width: D,
              height: D,
              WebkitMaskImage: softCircle,
              maskImage: softCircle,
            }}
          >
            <motion.div className="absolute inset-0" style={{ scale: inv }}>
              <motion.img
                src={profile.portrait}
                alt=""
                draggable={false}
                decoding="async"
                className="absolute left-0 top-0 max-w-none"
                style={{ x: ix, y: iy, left: stage.left, top: stage.top, width: stage.stageW, height: stage.stageH }}
              />
            </motion.div>
          </motion.div>

          {/* soft red glow following the cursor (gradient only, no blur filter) */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full will-change-transform"
            style={{
              x: gx,
              y: gy,
              scale: s,
              width: R * 2.6,
              height: R * 2.6,
              background: "radial-gradient(circle, transparent 38%, rgba(240,40,45,0.18) 55%, transparent 70%)",
            }}
          />
        </>
      )}

      {/* blend the scene into the page */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 via-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-black/75 via-black/35 to-transparent lg:block" />

      {/* hint */}
      <div
        className={`pointer-events-none absolute bottom-[24%] lg:bottom-[14%] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300 transition-opacity duration-500 ${
          active ? "opacity-0" : "opacity-100"
        }`}
        style={{ left: stage.centerX }}
      >
        <GiSpiderWeb className="text-sm text-accent" />
        <span className="hidden lg:inline">Hover to unmask</span>
        <span className="lg:hidden">Touch to unmask</span>
      </div>

      {children}
    </motion.div>
  );
}
