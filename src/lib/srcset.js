/* srcset for site photos that have an 800px copy made at build time
   (scripts/img-sizes.mjs). Anything else gets no srcset and loads as before. */
const BIG = new Set(__BIG_IMAGES__);
export function srcSet(src) {
  if (!src || !BIG.has(src)) return undefined;
  return `${src.replace(/\.(webp|jpe?g|png)$/i, "-800.webp")} 800w, ${src} 1600w`;
}
