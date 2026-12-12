/**
 * Turns the media team's official logo (a JPEG on a solid black background)
 * into web-ready brand assets:
 *
 *   public/brand/logo-full.png      transparent horizontal lockup
 *   public/brand/logo-emblem.png    transparent emblem only (square, 512px)
 *   public/brand/logo-emblem-128.png small palette PNG for non-optimized uses
 *   src/app/icon.png                512px emblem — browser/app icon
 *   src/app/apple-icon.png          180px emblem on brand purple (iOS has no transparency)
 *   src/app/favicon.ico             16/32/48px emblem
 *
 *   node scripts/process-logo.mjs [source]
 *   (default: public/media/founders/logo.jpg)
 *
 * The source is white/gold line art with a purple centre on pure black. Alpha
 * is derived from brightness and then un-premultiplied against black, so the
 * gold edges keep their glow instead of picking up a dark fringe on white.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = process.argv[2] ?? join(ROOT, "public", "media", "founders", "logo.jpg");
const BRAND = join(ROOT, "public", "brand");
mkdirSync(BRAND, { recursive: true });

const ALPHA_LOW = 10; // max(r,g,b) at or below → fully transparent
const ALPHA_HIGH = 70; // at or above → fully opaque

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = (x, y) => (y * W + x) * 3;

// 1. Build RGBA. Everything is treated as artwork on black: brightness gives
//    coverage, and the colour is "un-premultiplied" so it stays clean on white.
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = px(x, y);
    const o = (y * W + x) * 4;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const m = Math.max(r, g, b);
    const a = Math.min(1, Math.max(0, (m - ALPHA_LOW) / (ALPHA_HIGH - ALPHA_LOW)));
    if (a === 0) continue;
    const un = (c) => Math.min(255, Math.round(c / a));
    out[o] = un(r);
    out[o + 1] = un(g);
    out[o + 2] = un(b);
    out[o + 3] = Math.round(a * 255);
  }
}

function bbox(x0, y0, x1, y1, threshold = 12) {
  let bx0 = x1, by0 = y1, bx1 = x0, by1 = y0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      if (out[(y * W + x) * 4 + 3] > threshold) {
        if (x < bx0) bx0 = x;
        if (x > bx1) bx1 = x;
        if (y < by0) by0 = y;
        if (y > by1) by1 = y;
      }
  if (bx0 > bx1 || by0 > by1) return { left: 0, top: 0, width: W, height: H };
  return { left: bx0, top: by0, width: bx1 - bx0 + 1, height: by1 - by0 + 1 };
}

// 2. Full horizontal lockup.
const full = bbox(0, 0, W, H);
await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .extract(full)
  .png({ compressionLevel: 9 })
  .toFile(join(BRAND, "logo-full.png"));

// 3. Emblem: the first wide block of artwork on the left, before the wordmark.
const activeColumns = new Array(W).fill(0);
for (let x = 0; x < W; x++) {
  let max = 0;
  for (let y = 0; y < H; y++) max = Math.max(max, out[(y * W + x) * 4 + 3]);
  activeColumns[x] = max;
}
let emblemRun = null;
let runStart = -1;
for (let x = 0; x <= W; x++) {
  const active = x < W && activeColumns[x] > 20;
  if (active && runStart < 0) runStart = x;
  if (!active && runStart >= 0) {
    if (x - runStart > 80) {
      emblemRun = [runStart, x - 1];
      break;
    }
    runStart = -1;
  }
}
if (!emblemRun) emblemRun = [0, Math.min(W - 1, Math.round(full.width * 0.3))];
const em = bbox(emblemRun[0], 0, emblemRun[1] + 1, H);
const side = Math.max(em.width, em.height);
const emblemBuf = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .extract(em)
  .extend({
    top: Math.floor((side - em.height) / 2),
    bottom: Math.ceil((side - em.height) / 2),
    left: Math.floor((side - em.width) / 2),
    right: Math.ceil((side - em.width) / 2),
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();
await sharp(emblemBuf).resize(512, 512).png({ compressionLevel: 9 }).toFile(join(BRAND, "logo-emblem.png"));
// Small emblem for places that bypass the image optimizer (Bible intro).
await sharp(emblemBuf).resize(128, 128).png({ palette: true, quality: 92, compressionLevel: 9 }).toFile(join(BRAND, "logo-emblem-128.png"));
console.log(`full ${full.width}×${full.height}, emblem ${em.width}×${em.height} at x=${em.left}`);

// 4. App icons.
const APP = join(ROOT, "src", "app");
// Icons are served as-is (not via the image optimizer), so palette-compress them.
await sharp(emblemBuf).resize(512, 512).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(APP, "icon.png"));
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#22103a" } })
  .composite([{ input: await sharp(emblemBuf).resize(150, 150).png().toBuffer(), gravity: "center" }])
  .png({ palette: true, quality: 90, compressionLevel: 9 })
  .toFile(join(APP, "apple-icon.png"));

// 5. favicon.ico — PNG-compressed entries (supported by all current browsers).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(emblemBuf).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
writeFileSync(join(APP, "favicon.ico"), Buffer.concat([header, ...pngs]));
console.log("wrote public/brand/logo-full.png, public/brand/logo-emblem.png, src/app/{icon.png,apple-icon.png,favicon.ico}");
