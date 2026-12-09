// Before `vite build`: makes an 800px-wide copy of every large photo in
// public/placeholders and public/artists (name-800.webp). Pages use them via
// srcset so phones and small cards stop downloading 1600px originals.
import sharp from "sharp";
import { readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const DIRS = ["public/placeholders", "public/artists"];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let n = 0;
for (const dir of DIRS.filter(existsSync)) {
  for (const f of walk(dir)) {
    if (!/\.(webp|jpe?g|png)$/i.test(f) || /-800\.webp$/.test(f)) continue;
    const out = f.replace(/\.(webp|jpe?g|png)$/i, "-800.webp");
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(f).mtimeMs) continue;
    const meta = await sharp(f).metadata();
    if ((meta.width || 0) <= 900) continue;
    await sharp(f).resize({ width: 800 }).webp({ quality: 78 }).toFile(out);
    n++;
  }
}
console.log(`img-sizes: ${n} new 800px copies`);
