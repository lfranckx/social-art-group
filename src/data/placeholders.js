/* TEMP stock placeholders (free Unsplash) for non-artist spots:
   homepage doors, collages, story blocks, agency + partnerships pages.
   Swap for SAG's own imagery from the new deck before launch. */
const P = (f) => `/placeholders/${f}.webp`;

export const STOCK = {
  doors: P("editorial-2"),
  who: P("portrait-3"),
  what: P("salon-1"),
  partners: P("redcarpet-2"),
  how: P("editorial-1"),
};

/* Mixed order so neighbouring collage tiles never repeat. */
const MIX = [
  "portrait-1", "editorial-1", "beauty-1", "portrait-4", "redcarpet-1", "editorial-3",
  "portrait-2", "salon-1", "editorial-2", "beauty-2", "portrait-5", "redcarpet-2",
  "editorial-4", "portrait-3",
].map(P);

/* collage(start, count) -> [{ src, alt }] */
export const collage = (start, count) =>
  Array.from({ length: count }, (_, i) => ({ src: MIX[(start + i) % MIX.length], alt: "" }));
