/**
 * Generates the abstract placeholder artwork in public/placeholders/.
 *
 * These are deliberately NOT photographs: stock photos of strangers would
 * misrepresent the church. They are brand-coloured compositions that hold the
 * correct aspect ratios until the media team supplies real photography.
 *
 *   node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "placeholders");
mkdirSync(OUT, { recursive: true });

const GOLD = "#D4AF37";

function frame(w, h, { glowX, glowY, glowR = 0.55 }, motif) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1A0C2D"/>
      <stop offset="0.55" stop-color="#2E1450"/>
      <stop offset="1" stop-color="#4B1D72"/>
    </linearGradient>
    <radialGradient id="glow" cx="${glowX}" cy="${glowY}" r="${glowR}">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.42"/>
      <stop offset="0.35" stop-color="${GOLD}" stop-opacity="0.12"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <g fill="none" stroke="${GOLD}" stroke-linecap="round">${motif}</g>
  <rect width="${w}" height="${h}" filter="url(#grain)"/>
</svg>
`;
}

/** Fan of light rays from a point. */
function rays(cx, cy, len, count, spread, from = 90) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const a = ((from - spread / 2 + (spread * i) / (count - 1)) * Math.PI) / 180;
    const x = cx + Math.cos(a) * len;
    const y = cy + Math.sin(a) * len;
    const op = (0.08 + 0.22 * Math.sin((Math.PI * i) / (count - 1))).toFixed(2);
    out += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke-width="1.2" stroke-opacity="${op}"/>`;
  }
  return out;
}

/** Gothic-free, round-headed arch (Romanesque window). */
function arch(x, y, w, h, op = 0.5, sw = 1.5) {
  const r = w / 2;
  return `<path d="M${x} ${y + h} V${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h}" stroke-width="${sw}" stroke-opacity="${op}"/>`;
}

function archLit(x, y, w, h) {
  const r = w / 2;
  return `${arch(x, y, w, h, 0.65, 2)}${arch(x + w * 0.08, y + w * 0.08, w * 0.84, h - w * 0.08, 0.25, 1)}
  <path d="M${x + w * 0.08} ${y + h} V${y + r} A${r * 0.92} ${r * 0.92} 0 0 1 ${x + w * 0.92} ${y + r} V${y + h} Z" fill="${GOLD}" fill-opacity="0.06" stroke="none"/>
  <line x1="${x + r}" y1="${y + w * 0.08}" x2="${x + r}" y2="${y + h}" stroke-width="1" stroke-opacity="0.22"/>
  <line x1="${x + w * 0.08}" y1="${y + r}" x2="${x + w * 0.92}" y2="${y + r}" stroke-width="1" stroke-opacity="0.22"/>`;
}

function openBook(cx, cy, w) {
  const h = w * 0.32;
  let lines = "";
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    lines += `<path d="M${cx} ${cy + h * 0.15 + t * h * 0.7} Q${cx - w * 0.25} ${cy - h * 0.1 + t * h * 0.7} ${cx - w * 0.46} ${cy + t * h * 0.7}" stroke-width="1" stroke-opacity="0.18"/>`;
    lines += `<path d="M${cx} ${cy + h * 0.15 + t * h * 0.7} Q${cx + w * 0.25} ${cy - h * 0.1 + t * h * 0.7} ${cx + w * 0.46} ${cy + t * h * 0.7}" stroke-width="1" stroke-opacity="0.18"/>`;
  }
  return `<path d="M${cx} ${cy + h * 0.1} Q${cx - w * 0.26} ${cy - h * 0.35} ${cx - w / 2} ${cy - h * 0.05} V${cy + h} Q${cx - w * 0.26} ${cy + h * 0.6} ${cx} ${cy + h * 1.1} Q${cx + w * 0.26} ${cy + h * 0.6} ${cx + w / 2} ${cy + h} V${cy - h * 0.05} Q${cx + w * 0.26} ${cy - h * 0.35} ${cx} ${cy + h * 0.1} Z" stroke-width="2" stroke-opacity="0.6"/>
  <line x1="${cx}" y1="${cy + h * 0.1}" x2="${cx}" y2="${cy + h * 1.1}" stroke-width="1.5" stroke-opacity="0.5"/>${lines}`;
}

function globe(cx, cy, r) {
  let g = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.6" stroke-opacity="0.55"/>`;
  for (let i = 1; i < 6; i++) {
    const rx = (r * i) / 6;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${r}" stroke-width="1" stroke-opacity="0.2"/>`;
  }
  for (let i = -2; i <= 2; i++) {
    const y = cy + (r * i) / 3;
    const half = Math.sqrt(Math.max(r * r - (y - cy) ** 2, 0));
    g += `<line x1="${(cx - half).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(cx + half).toFixed(1)}" y2="${y.toFixed(1)}" stroke-width="1" stroke-opacity="0.2"/>`;
  }
  return g;
}

function bust(cx, cy, s) {
  return `<g stroke="none" fill="#ffffff" fill-opacity="0.07">
    <circle cx="${cx}" cy="${cy}" r="${s * 0.2}"/>
    <path d="M${cx - s * 0.48} ${cy + s * 0.95} C${cx - s * 0.46} ${cy + s * 0.42} ${cx - s * 0.2} ${cy + s * 0.28} ${cx} ${cy + s * 0.28} C${cx + s * 0.2} ${cy + s * 0.28} ${cx + s * 0.46} ${cy + s * 0.42} ${cx + s * 0.48} ${cy + s * 0.95} Z"/>
  </g>`;
}

const DESKTOP = [2400, 1260];
const MOBILE = [1080, 1440];

const art = {
  // Hero carousel — desktop motif sits right of centre so headlines read on the left.
  "slide-conference-desktop": frame(...DESKTOP, { glowX: 0.68, glowY: 0.1 }, rays(1630, -60, 1500, 34, 70)),
  "slide-conference-mobile": frame(...MOBILE, { glowX: 0.5, glowY: 0.05, glowR: 0.7 }, rays(540, -60, 1100, 26, 70)),
  "slide-school-desktop": frame(...DESKTOP, { glowX: 0.7, glowY: 0.35 }, openBook(1680, 520, 980)),
  "slide-school-mobile": frame(...MOBILE, { glowX: 0.5, glowY: 0.22, glowR: 0.6 }, openBook(540, 300, 860)),
  "slide-branches-desktop": frame(
    ...DESKTOP,
    { glowX: 0.72, glowY: 0.45 },
    arch(1260, 360, 260, 640) + archLit(1580, 220, 320, 780) + arch(1960, 360, 260, 640),
  ),
  "slide-branches-mobile": frame(
    ...MOBILE,
    { glowX: 0.5, glowY: 0.25, glowR: 0.6 },
    arch(150, 210, 210, 480) + archLit(410, 120, 260, 570) + arch(720, 210, 210, 480),
  ),
  "slide-welcome-desktop": frame(...DESKTOP, { glowX: 0.72, glowY: 0.4 }, archLit(1500, 140, 520, 1120)),
  "slide-welcome-mobile": frame(...MOBILE, { glowX: 0.5, glowY: 0.25, glowR: 0.6 }, archLit(330, 100, 420, 700)),
  "slide-global-desktop": frame(...DESKTOP, { glowX: 0.72, glowY: 0.5 }, globe(1720, 640, 470)),
  "slide-global-mobile": frame(...MOBILE, { glowX: 0.5, glowY: 0.28, glowR: 0.6 }, globe(540, 420, 330)),

  // Section imagery
  "event-conference": frame(1600, 1000, { glowX: 0.5, glowY: 0.05, glowR: 0.7 }, rays(800, -40, 1150, 30, 80)),
  "event-prayer": frame(1600, 1000, { glowX: 0.5, glowY: 0.45 }, archLit(620, 140, 360, 860)),
  "event-school": frame(1600, 1000, { glowX: 0.5, glowY: 0.4 }, openBook(800, 420, 900)),
  "branch-arches": frame(1600, 1000, { glowX: 0.5, glowY: 0.45 }, arch(380, 300, 220, 700) + archLit(660, 180, 280, 820) + arch(1000, 300, 220, 700)),
  "global-globe": frame(1600, 1600, { glowX: 0.5, glowY: 0.5 }, globe(800, 800, 560)),
  "portrait-founder": frame(800, 1000, { glowX: 0.5, glowY: 0.3 }, arch(170, 90, 460, 910, 0.35) + bust(400, 400, 520)),
  "school-classroom": frame(1200, 1500, { glowX: 0.5, glowY: 0.3, glowR: 0.65 }, openBook(600, 640, 900) + rays(600, -40, 700, 18, 50)),
  "og-default": frame(1200, 630, { glowX: 0.75, glowY: 0.3 }, archLit(820, 70, 230, 560)),
};

for (const [name, svg] of Object.entries(art)) {
  writeFileSync(join(OUT, `${name}.svg`), svg);
}
console.log(`Wrote ${Object.keys(art).length} placeholders to public/placeholders/`);
