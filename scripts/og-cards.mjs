// Before `vite build`: makes a 1200×630 JPG share card for every artist from
// their headshot (public/og/<slug>.jpg). WhatsApp, LinkedIn and iMessage show
// these when an artist link is pasted. Re-runs on every build, so new photos
// from SAG flow through automatically.
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";
import { ARTISTS } from "../src/data/artists.js";

mkdirSync("public/og", { recursive: true });
let n = 0;
for (const a of ARTISTS) {
  const src = `public${a.headshot}`;
  if (!existsSync(src)) { console.warn(`og-cards: missing ${src}`); continue; }
  // photo fills the card, cropped toward the face/subject; dark band on the right keeps it on-brand
  const photo = await sharp(src).resize(630, 630, { fit: "cover", position: sharp.strategy.attention }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0b0b0b" } })
    .composite([
      { input: photo, left: 0, top: 0 },
      { input: "public/sag-logo-white.png", left: 795, top: 195 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${a.slug}.jpg`);
  n++;
}
console.log(`og-cards: ${n} artist cards`);
