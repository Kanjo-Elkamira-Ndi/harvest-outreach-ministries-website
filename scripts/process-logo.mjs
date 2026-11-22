/**
 * Turns the media team's logo (a JPEG on a solid black background) into
 * web-ready brand assets:
 *
 *   public/brand/logo-full.png      transparent lockup (emblem + HARVEST + tagline)
 *   public/brand/logo-emblem.png    transparent emblem only (square, 512px)
 *   public/brand/logo-emblem-128.png small palette PNG for non-optimized uses
 *   src/app/icon.png                512px emblem — browser/app icon
 *   src/app/apple-icon.png          180px emblem on brand purple (iOS has no transparency)
 *   src/app/favicon.ico             16/32/48px emblem
 *
 *   node scripts/process-logo.mjs [source]   (default: media-inbox/logo-source.jpg)
 *
 * Background removal: the purple disc is detected and kept fully opaque;
 * everything outside it gets alpha from brightness and is "un-premultiplied"
 * against black, so gold edges and sparkles keep their glow instead of a dark
 * fringe when shown on white.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = process.argv[2] ?? join(ROOT, "media-inbox", "logo-source.jpg");
const BRAND = join(ROOT, "public", "brand");
mkdirSync(BRAND, { recursive: true });

const ALPHA_LOW = 12; // max(r,g,b) at or below → fully transparent
const ALPHA_HIGH = 80; // at or above → fully opaque

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = (x, y) => (y * W + x) * 3;

// 1. Find the purple disc (inside the gold ring).
let minX = W, minY = H, maxX = 0, maxY = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = px(x, y);
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const purple = b > 45 && r > 25 && g < r * 0.6 && b > g + 30;
    if (purple) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
const cx = (minX + maxX) / 2;
const cy = (minY + maxY) / 2;
const rDisc = Math.max(maxX - minX, maxY - minY) / 2;
console.log(`disc centre (${cx.toFixed(0)}, ${cy.toFixed(0)}) radius ${rDisc.toFixed(0)}`);

// 2. Build RGBA with un-premultiplied alpha outside the disc.
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = px(x, y);
    const o = (y * W + x) * 4;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const inside = Math.hypot(x - cx, y - cy) <= rDisc;
    let a = 1;
    if (!inside) {
      const m = Math.max(r, g, b);
      a = Math.min(1, Math.max(0, (m - ALPHA_LOW) / (ALPHA_HIGH - ALPHA_LOW)));
    }
    if (a === 0) continue;
    const un = (c) => (inside ? c : Math.min(255, Math.round(c / Math.max(a, (Math.max(r, g, b) || 1) / 255))));
    out[o] = un(r);
    out[o + 1] = un(g);
    out[o + 2] = un(b);
    out[o + 3] = Math.round(a * 255);
  }
}

// 3. Trim to content.
function bbox(x0, y0, x1, y1) {
  let bx0 = x1, by0 = y1, bx1 = x0, by1 = y0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      if (out[(y * W + x) * 4 + 3] > 10) {
        if (x < bx0) bx0 = x;
        if (x > bx1) bx1 = x;
        if (y < by0) by0 = y;
        if (y > by1) by1 = y;
      }
  return { left: bx0, top: by0, width: bx1 - bx0 + 1, height: by1 - by0 + 1 };
}
const rgba = { raw: { width: W, height: H, channels: 4 } };
const full = bbox(0, 0, W, H);
await sharp(out, rgba).extract(full).resize({ width: 900, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(join(BRAND, "logo-full.png"));

// 4. Emblem: rows from the top down to the first near-empty row below the disc
//    (the gap between the thorn ring and the HARVEST lettering).
let emblemBottom = Math.min(H - 1, Math.round(cy + rDisc * 1.45));
for (let y = Math.round(cy + rDisc * 1.05); y < H; y++) {
  let opaque = 0;
  for (let x = 0; x < W; x++) if (out[(y * W + x) * 4 + 3] > 40) opaque++;
  if (opaque < 3) {
    emblemBottom = y;
    break;
  }
}
const em = bbox(0, 0, W, emblemBottom);
const side = Math.max(em.width, em.height);
const emblemBuf = await sharp(out, rgba)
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
console.log(`full ${full.width}×${full.height}, emblem ${em.width}×${em.height} (bottom row ${emblemBottom})`);

// 5. App icons.
const APP = join(ROOT, "src", "app");
// Icons are served as-is (not via the image optimizer), so palette-compress them.
await sharp(emblemBuf).resize(512, 512).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(APP, "icon.png"));
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#22103a" } })
  .composite([{ input: await sharp(emblemBuf).resize(150, 150).png().toBuffer(), gravity: "center" }])
  .png({ palette: true, quality: 90, compressionLevel: 9 })
  .toFile(join(APP, "apple-icon.png"));

// 6. favicon.ico — PNG-compressed entries (supported by all current browsers).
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
