// Re-generate the hero images after editing the cut-outs:  npx -p jimp@0.22 node design-src/bake-hero.cjs  (or: npm i -D jimp@0.22 && node design-src/bake-hero.cjs)
// Bakes the hero colour grade + lighting into the images so the browser does no live filters/blends.
const Jimp = require('jimp');
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// CSS-like ellipse gradient: alpha a at centre, fading to 0 at `stop` (fraction of radius)
const ell = (x, y, W, H, cx, cy, rx, ry, a, stop, inner = 0) => {
  const t = Math.hypot((x / W - cx) / rx, (y / H - cy) / ry);
  if (t <= inner) return a;
  return a * clamp(1 - (t - inner) / (stop - inner));
};
const softLight = (b, s) => (s <= 0.5 ? b - (1 - 2 * s) * b * (1 - b) : b + (2 * s - 1) * ((b <= 0.25 ? ((16 * b - 12) * b + 4) * b : Math.sqrt(b)) - b));
function grade(c, { bright, contrast, sat }) {
  let [r, g, b] = c.map((v) => v * bright);
  [r, g, b] = [r, g, b].map((v) => (v - 0.5) * contrast + 0.5);
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return [r, g, b].map((v) => clamp(l + (v - l) * sat));
}
function light(c, x, y, W, H, rim = 1) {
  let [r, g, b] = c;
  // red backlight on both sides (screen)
  const red = rim * Math.max(ell(x, y, W, H, 0.28, 0.34, 0.14, 0.34, 0.32, 0.7), ell(x, y, W, H, 0.72, 0.34, 0.14, 0.34, 0.32, 0.7));
  r = 1 - (1 - r) * (1 - red * 1.0); g = 1 - (1 - g) * (1 - red * 0.12); b = 1 - (1 - b) * (1 - red * 0.16);
  // key light (soft-light, warm white)
  const k = ell(x, y, W, H, 0.5, 0.24, 0.26, 0.24, 0.7, 0.72);
  if (k > 0) { r = r + (softLight(r, 1) - r) * k * 0.5; g = g + (softLight(g, 0.86) - g) * k * 0.5; b = b + (softLight(b, 0.86) - b) * k * 0.5; }
  // shadows (multiply)
  const yy = y / H;
  const s1 = ell(x, y, W, H, 0.5, 0.7, 0.22, 0.12, 0.6, 0.8);
  const s2 = 0.35 * clamp((yy - 0.62) / 0.28);
  const vt = Math.hypot((x / W - 0.5) / 0.6, (y / H - 0.38) / 0.55);
  const s3 = 0.5 * clamp((vt - 0.6) / 0.4);
  for (const s of [s1, s2, s3]) { r *= 1 - s * (1 - 25 / 255); g *= 1 - s; b *= 1 - s * (1 - 4 / 255); }
  return [r, g, b];
}
(async () => {
  const dir = __dirname + '/../public/images/';
  const sp = await Jimp.read(__dirname + '/spidey-cutout.png');
  const am = await Jimp.read(__dirname + '/aman-cutout.png');
  const W = sp.bitmap.width, H = sp.bitmap.height;
  const S = sp.bitmap.data, A = am.bitmap.data;

  // red rim glow behind Spider-Man (replaces the live CSS drop-shadows)
  const glowWide = new Jimp(W, H, 0x00000000), glowTight = new Jimp(W, H, 0x00000000);
  for (let k = 0; k < W * H; k++) {
    const a = S[k * 4 + 3];
    glowWide.bitmap.data.set([255, 20, 30, a], k * 4);
    glowTight.bitmap.data.set([255, 60, 60, a], k * 4);
  }
  glowWide.blur(16); glowTight.blur(3);
  const out = new Jimp(W, H, 0x00000000);
  const O = out.bitmap.data, GW = glowWide.bitmap.data, GT = glowTight.bitmap.data;

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const sa = S[i + 3] / 255;
    let c = grade([S[i] / 255, S[i + 1] / 255, S[i + 2] / 255], { bright: 0.9, contrast: 1.22, sat: 1.3 });
    c = light(c, x, y, W, H);
    // glow under the figure: wide (0.45) + tight (0.9)
    const ga = clamp((GW[i + 3] / 255) * 0.45 + (GT[i + 3] / 255) * 0.9);
    const outA = sa + ga * (1 - sa);
    const mix = (fg, bgc) => (outA ? (fg * sa + bgc * ga * (1 - sa)) / outA : 0);
    O[i] = mix(c[0], 1) * 255; O[i + 1] = mix(c[1], 0.12) * 255; O[i + 2] = mix(c[2], 0.15) * 255; O[i + 3] = outA * 255;

    // Aman: lighter grade, same lighting inside Spider-Man's silhouette
    const aa = A[i + 3];
    if (aa) {
      let p = grade([A[i] / 255, A[i + 1] / 255, A[i + 2] / 255], { bright: 0.95, contrast: 1.1, sat: 1.05 });
      const lit = light(p, x, y, W, H, 0);
      p = p.map((v, j) => v + (lit[j] - v) * sa);
      A[i] = p[0] * 255; A[i + 1] = p[1] * 255; A[i + 2] = p[2] * 255;
    }
  }
  await out.writeAsync(dir + 'spidey-lit.png');
  await am.writeAsync(dir + 'aman-lit.png');
  
  
})();
