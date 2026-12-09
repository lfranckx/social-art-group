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
const P = (f) => `/placeholders/${f}.webp`;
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

/* SAMPLE bio (neutral, reads as finished copy). Replace with each artist's real bio. */
const cap = (s) => s.replace(/(^|[\s'-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
const sampleBio = (name, discipline) => [
  `${cap(name)} is a ${discipline.toLowerCase()} artist represented by Social Art Group, working across editorial, commercial and education.`,
  `Their work moves between the salon chair, the set and the stage, with a focus on craft that holds up on camera and in real life.`,
];

/* SAG ROSTER — real names from the live socialartgroup.com roster.
   Social links are generic (instagram.com / tiktok.com / facebook.com) until SAG approves real profiles.
   Disciplines are best guesses from handles (colorist → Color etc.) — confirm with SAG.
   Photos, bios and portfolio images are still placeholders. */
const raw = [
  ["johnny ramirez", 1, "Hair"],
  ["leysa carrillo", 2, "Makeup"],
  ["sonna brado", 3, "Hair"],
  ["wes palmer", 4, "Hair"],
  ["jessica scott santo", 5, "Hair"],
  ["jack howard", 6, "Color"],
  ["min kim", 7, "Color"],
  ["michelle o'connor", 8, "Makeup"],
  ["ira pope sage", 9, "Hair"],
  ["tippi shorter", 10, "Hair"],
  ["lisa giles", 11, "Hair"],
  ["savvy hicks", 12, "Hair"],
  ["gina bianca", 13, "Hair"],
  ["pekela riley", 14, "Hair"],
  ["chita beseau", 15, "Hair"],
  ["ethan king", 16, "Barbering"],
  ["laura gibson", 17, "Color"],
  ["rolando aqui", 18, "Hair"],
  ["jay mahmood", 19, "Hair"],
  ["whitney vermeer", 20, "Hair"],
  ["greg gilmore", 21, "Hair"],
  ["jorge x", 22, "Education"],
  ["erin ray", 23, "Hair"],
  ["danielle fusco", 24, "Hair"],
];

/* Every artist shows Instagram, TikTok and Facebook by default.
   To drop a platform an artist isn't on, add an override, e.g.
   "sonna brado": ["instagram", "tiktok"], */
const ALL_PLATFORMS = ["instagram", "tiktok", "facebook"];
const PLATFORMS = {};
const platformsFor = (name) => PLATFORMS[name] || ALL_PLATFORMS;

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
  })),
  social: [],
});

export const ARTISTS = raw.map(([name, n, discipline]) => ({
  slug: slugify(name),
  name,
  handle: null,
  /* Only platforms the artist is actually on (checked Dec 2026).
     Links go to the platform's homepage, not the artist's profile, until SAG approves. */
  instagram: platformsFor(name).includes("instagram") ? "https://instagram.com" : null,
  facebook: platformsFor(name).includes("facebook") ? "https://facebook.com" : null,
  tiktok: platformsFor(name).includes("tiktok") ? "https://tiktok.com" : null,
  discipline,
  headline: "Placeholder headline",
  headshot: photo(n),
  bio: sampleBio(name, discipline),
  /* reach: { instagram: "120k", tiktok: "45k" } — shown under the name when filled in */
  reach: null,
  portfolio: placeholderPortfolio(n, name),
  /* Top content: 2–3 posts linking out to Instagram / TikTok. */
  /* Top content: one tile per platform the artist is on — no repeats. */
  topContent: [
    ["Instagram", "https://instagram.com"],
    ["TikTok", "https://tiktok.com"],
    ["Facebook", "https://facebook.com"],
  ]
    .filter(([p]) => platformsFor(name).includes(p.toLowerCase()))
    .map(([platform, url], k) => ({ platform, url, thumb: pick("social", n + k) })),
}));

/* SAMPLE category sets by discipline, so every artist shows their own kind of
   work until SAG sends real portfolios. Real data: give each artist their own
   `categories` list and matching `portfolio` arrays (see the note further down). */
const SAMPLE_SETS = {
  Hair: [["bridal", "Bridal"], ["editorial", "Editorial"], ["runway", "Runway"], ["commercial", "Commercial"]],
  Color: [["colorWork", "Color Work"], ["transformations", "Transformations"], ["editorial", "Editorial"]],
  Makeup: [["beauty", "Beauty"], ["redCarpet", "Red Carpet"], ["bridal", "Bridal"], ["editorial", "Editorial"]],
  Barbering: [["cuts", "Cuts"], ["grooming", "Grooming"], ["editorial", "Editorial"]],
  Education: [["classes", "Classes"], ["stage", "Stage"], ["editorial", "Editorial"]],
};
const POOL_FOR = { editorial: "editorial", redCarpet: "redCarpet", runway: "redCarpet", commercial: "commercial", beauty: "portrait", bridal: "portrait", stage: "redCarpet" };
ARTISTS.forEach((a, n) => {
  const set = SAMPLE_SETS[a.discipline] || SAMPLE_SETS.Hair;
  // vary it a little per artist: everyone gets 2 to all of their discipline's categories
  const take = set.slice(0, 2 + (n % (set.length - 1)));
  a.categories = take.map(([key, label]) => ({ key, label }));
  take.forEach(([key], k) => {
    const pool = POOL_FOR[key] || ["commercial", "editorial", "portrait"][k % 3];
    a.portfolio[key] = [1, 2, 3, 4].slice(0, 2 + ((n + k) % 3)).map((j) => ({ src: pick(pool, n + j + k), alt: `${a.name} ${key} ${j}` }));
  });
});

/* SAMPLE media on Sonna Brado's page, one of each type the portfolio supports.
   Shows the team how video, GIF and Vimeo/YouTube items look. Remove or replace
   with real content: see the content guide in the project docs. */
const sample = ARTISTS.find((x) => x.slug === "sonna-brado");
if (sample) {
  sample.portfolio.commercial = [
    { src: "/samples/sample-clip.mp4", poster: "/samples/sample-clip.webp", ratio: 16 / 9, alt: "Sample video clip", caption: "sample: video file (mp4)" },
    { src: "/samples/sample-loop.gif", ratio: 16 / 9, alt: "Sample GIF", caption: "sample: gif" },
    { embed: "https://player.vimeo.com/video/76979871", poster: "/placeholders/editorial-2.webp", ratio: 16 / 9, alt: "Sample Vimeo film", caption: "sample: vimeo link" },
    ...sample.portfolio.commercial,
  ];
  /* SAMPLE custom categories: Sonna's own set instead of the defaults */
  sample.categories = [
    { key: "commercial", label: "Commercial" },
    { key: "runway", label: "Runway" },
    { key: "education", label: "Education" },
  ];
  sample.portfolio.runway = sample.portfolio.editorial;
  sample.portfolio.education = sample.portfolio.redCarpet;
}

/* What each artist can be booked for. SAMPLE values by discipline until SAG
   confirms per artist; real data: set a.availableFor = ["campaigns", "education", "events"]. */
export const AVAILABILITY = ["campaigns", "education", "events", "content"];
const SAMPLE_AVAIL = [["campaigns", "events"], ["campaigns", "education", "events"], ["campaigns", "content"], ["education", "events", "content"]];
ARTISTS.forEach((a, n) => {
  if (!a.availableFor) a.availableFor = a.discipline === "Education" ? ["education", "events"] : SAMPLE_AVAIL[n % SAMPLE_AVAIL.length];
});

export const getArtist = (slug) => ARTISTS.find((a) => a.slug === slug);

/* Only sections with content are shown (sparse categories are fine). */
/* Portfolio categories are per artist. Each artist can list their own in
   `categories`, in the order they should appear, e.g.
     categories: [{ key: "bridal", label: "Bridal" }, { key: "runway", label: "Runway" }],
     portfolio: { bridal: [...items], runway: [...items], video: [...], social: [] }
   Without `categories`, the defaults are Commercial, Editorial, Red Carpet.
   Any category with no items is hidden automatically. Biography always comes
   first; Video and Social always come last. */
export const DEFAULT_CATEGORIES = [
  { key: "commercial", label: "Commercial" },
  { key: "editorial", label: "Editorial" },
  { key: "redCarpet", label: "Red Carpet" },
];
export const categoriesFor = (artist) => artist.categories?.length ? artist.categories : DEFAULT_CATEGORIES;

export const sectionsFor = (artist) => [
  ...(artist.bio?.length ? [{ key: "biography", label: "Biography" }] : []),
  ...categoriesFor(artist).filter((c) => artist.portfolio[c.key]?.length),
  ...(artist.portfolio.video?.length ? [{ key: "video", label: "Video" }] : []),
  ...(artist.topContent?.length || artist.portfolio.social?.length ? [{ key: "social", label: "Social" }] : []),
];
