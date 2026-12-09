/* ============================================================
   ARTIST ROSTER — single source of truth for the portfolio.
   PLACEHOLDER CONTENT: names/handles/photos come from the current
   roster. Disciplines, bios, headlines and portfolio images are
   placeholders until SAG sends the final artist list + deck.
   To add an artist: copy one object, give it a unique slug.
   Empty portfolio sections are hidden automatically.
   ============================================================ */


/* TEMP placeholder photos: free Unsplash stock in /public/placeholders,
   grouped by type so each portfolio section looks right. NOT SAG artists.
   Replace with each artist's real content before launch. */
const P = (f) => `/placeholders/${f}.jpg`;
const POOLS = {
  portrait: ["portrait-1", "portrait-2", "portrait-3", "portrait-4", "portrait-5"].map(P),
  commercial: ["beauty-1", "beauty-2", "salon-1", "portrait-3"].map(P),
  editorial: ["editorial-1", "editorial-2", "editorial-3", "editorial-4"].map(P),
  redCarpet: ["redcarpet-1", "redcarpet-2"].map(P),
  social: ["salon-1", "beauty-2", "editorial-3", "beauty-1"].map(P),
};
const pick = (pool, n) => POOLS[pool][Math.abs(n) % POOLS[pool].length];
const photo = (n) => pick("portrait", n);

/* Portfolio sections, in display order (biography first per Dec 2 call). */
export const SECTIONS = [
  { key: "biography", label: "Biography" },
  { key: "commercial", label: "Commercial" },
  { key: "editorial", label: "Editorial" },
  { key: "redCarpet", label: "Red Carpet" },
  { key: "video", label: "Video" },
  { key: "social", label: "Social" },
];

/* Disciplines used for the roster filter. Confirm with SAG. */
export const DISCIPLINES = ["Hair", "Color", "Makeup", "Barbering", "Education"];

const PLACEHOLDER_BIO = [
  "Placeholder biography. Final copy will come from Social Art Group.",
  "Two or three short paragraphs work best: background, signature work, and notable clients or stages.",
];

/* PLACEHOLDER ROSTER — 25 slots (target from the Dec 2 call).
   Real names, handles and photos come from SAG's artist list. */
const raw = [
  ["artist name 01", "@artisthandle01", 1, "Color"],
  ["artist name 02", "@artisthandle02", 2, "Makeup"],
  ["artist name 03", "@artisthandle03", 3, "Hair"],
  ["artist name 04", "@artisthandle04", 4, "Barbering"],
  ["artist name 05", "@artisthandle05", 5, "Education"],
  ["artist name 06", "@artisthandle06", 6, "Hair"],
  ["artist name 07", "@artisthandle07", 7, "Color"],
  ["artist name 08", "@artisthandle08", 8, "Hair"],
  ["artist name 09", "@artisthandle09", 9, "Color"],
  ["artist name 10", "@artisthandle10", 10, "Makeup"],
  ["artist name 11", "@artisthandle11", 11, "Hair"],
  ["artist name 12", "@artisthandle12", 12, "Barbering"],
  ["artist name 13", "@artisthandle13", 13, "Education"],
  ["artist name 14", "@artisthandle14", 14, "Hair"],
  ["artist name 15", "@artisthandle15", 15, "Color"],
  ["artist name 16", "@artisthandle16", 16, "Hair"],
  ["artist name 17", "@artisthandle17", 17, "Color"],
  ["artist name 18", "@artisthandle18", 18, "Makeup"],
  ["artist name 19", "@artisthandle19", 19, "Hair"],
  ["artist name 20", "@artisthandle20", 20, "Barbering"],
  ["artist name 21", "@artisthandle21", 21, "Education"],
  ["artist name 22", "@artisthandle22", 22, "Hair"],
  ["artist name 23", "@artisthandle23", 23, "Color"],
  ["artist name 24", "@artisthandle24", 24, "Hair"],
  ["artist name 25", "@artisthandle25", 25, "Color"]
];

const slugify = (s) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* Placeholder portfolio: reuses the headshot so layouts can be reviewed.
   Replace each array with real images: { src, alt, caption? }.
   Video items: { type: "video", src } (mp4) or { type: "embed", url } (IG/TikTok/YouTube link). */
const shot = (pool, n) => pick(pool, n);
const placeholderPortfolio = (n, name) => ({
  commercial: [1, 2, 3].map((k) => ({ src: shot("commercial", n + k), alt: `${name} commercial ${k}` })),
  editorial: [1, 2, 3, 4].map((k) => ({ src: shot("editorial", n + k), alt: `${name} editorial ${k}` })),
  redCarpet: [1, 2].map((k) => ({ src: shot("redCarpet", n + k), alt: `${name} red carpet ${k}` })),
  /* Placeholder videos (poster only). Real items: { title, poster, src } for mp4,
     { title, poster, vimeoId } for Vimeo, or { title, poster, url } to link out. */
  video: [1, 2].map((k) => ({
    title: `${name} — film ${k}`,
    poster: pick("editorial", n + k + 1),
    url: "#",
  })),
  social: [],
});

export const ARTISTS = raw.map(([name, handle, n, discipline]) => ({
  slug: slugify(name),
  name,
  handle,
  instagram: `https://instagram.com/${handle.replace("@", "")}`,
  tiktok: null,
  discipline,
  headline: "Placeholder headline",
  headshot: photo(n),
  bio: PLACEHOLDER_BIO,
  portfolio: placeholderPortfolio(n, name),
  /* Top content: 2–3 posts linking out to Instagram / TikTok. */
  topContent: [
    { platform: "Instagram", url: `https://instagram.com/${handle.replace("@", "")}`, thumb: pick("social", n) },
    { platform: "Instagram", url: `https://instagram.com/${handle.replace("@", "")}`, thumb: pick("social", n + 1) },
    { platform: "TikTok", url: "#", thumb: pick("social", n + 2) },
  ],
}));

export const getArtist = (slug) => ARTISTS.find((a) => a.slug === slug);

/* Only sections with content are shown (sparse categories are fine). */
export const sectionsFor = (artist) =>
  SECTIONS.filter((s) =>
    s.key === "biography"
      ? artist.bio?.length
      : s.key === "social"
      ? artist.topContent?.length || artist.portfolio.social?.length
      : artist.portfolio[s.key]?.length
  );
