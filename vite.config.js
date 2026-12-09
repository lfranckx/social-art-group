import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

// photos that have an 800px copy (made by scripts/img-sizes.mjs) → used for srcset
function bigImages() {
  const out = [];
  const walk = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) return walk(p);
    const m = p.match(/^public(\/.+)-800\.webp$/);
    if (m) {
      const base = m[1];
      const orig = ["webp", "jpg", "jpeg", "png"].map((e) => `${base}.${e}`).find((s) => existsSync(`public${s}`));
      if (orig) out.push(orig);
    }
  });
  ["public/placeholders", "public/artists"].filter(existsSync).forEach(walk);
  return out;
}

export default defineConfig({
  plugins: [react()],
  define: { __BIG_IMAGES__: JSON.stringify(bigImages()) },
  server: {
    port: 5173
  }
});
