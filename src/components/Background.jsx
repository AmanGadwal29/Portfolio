// Static page backdrop: faint grid + two soft colour washes.
// Nothing here animates, so it is painted once and never repainted while scrolling.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_0%,rgba(220,30,40,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_100%_60%,rgba(47,107,255,0.08),transparent_70%)]" />
    </div>
  );
}
