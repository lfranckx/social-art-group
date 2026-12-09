// After `vite build`: writes dist/<route>/index.html for every page with that
// page's own <title>, description, canonical and Open Graph tags baked in.
// Link previews (WhatsApp, iMessage, Slack, LinkedIn) and search crawlers read
// these without running JavaScript; the app still boots normally on top.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { ARTISTS } from "../src/data/artists.js";
import { catSlug as cat } from "../src/lib/routes.js";

const SITE = "https://socialartgroup.com";
const base = readFileSync("dist/index.html", "utf8");
const proper = (s) => s.replace(/(^|[\s'-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const pages = [
  { path: "/artists", title: "Artists", desc: "The Social Art Group roster: hair, color, makeup, barbering and education artists." },
  { path: "/agency", title: "Agency", desc: "Who Social Art Group is, how we work and the services we offer artists and brands." },
  { path: "/partnerships", title: "Partnerships", desc: "How brands partner with Social Art Group artists on campaigns, education, events and content." },
  { path: "/contact", title: "Contact", desc: "Talk to Social Art Group about representation, brand partnerships, education or events." },
  { path: "/brand-partnerships", title: "Brand Partnerships", desc: "Work with the artists, educators and creators beauty audiences already trust. Partnerships run end to end by Social Art Group." },
  { path: "/artist-management", title: "Artist Management", desc: "Representation for beauty artists, educators and creators: positioning, partnerships and platform growth." },
  ...ARTISTS.map((a) => ({
    path: `/artists/${cat(a.discipline)}/${a.slug}`,
    title: proper(a.name),
    desc: `${proper(a.name)}, ${a.discipline.toLowerCase()} artist represented by Social Art Group. Portfolio, biography and bookings.`,
    image: SITE + a.headshot,
  })),
];

const swap = (html, re, val) => html.replace(re, (m, a, b) => `${a}${esc(val)}${b}`);
for (const p of pages) {
  const full = `${p.title} | Social Art Group`;
  let h = base;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(full)}</title>`);
  h = swap(h, /(<meta name="description" content=")[^"]*(")/, p.desc);
  h = swap(h, /(<meta property="og:title" content=")[^"]*(")/, full);
  h = swap(h, /(<meta property="og:description" content=")[^"]*(")/, p.desc);
  h = swap(h, /(<meta property="og:url" content=")[^"]*(")/, SITE + p.path);
  h = swap(h, /(<meta name="twitter:title" content=")[^"]*(")/, full);
  h = swap(h, /(<meta name="twitter:description" content=")[^"]*(")/, p.desc);
  h = swap(h, /(<link rel="canonical" href=")[^"]*(")/, SITE + p.path);
  h = h.replace("</head>", `  <meta property="og:image" content="${esc(p.image || SITE + "/hero-poster.jpg")}" />\n  </head>`);
  mkdirSync(`dist${p.path}`, { recursive: true });
  writeFileSync(`dist${p.path}/index.html`, h);
}
// homepage also gets an og:image
writeFileSync("dist/index.html", base.replace("</head>", `  <meta property="og:image" content="${SITE}/hero-poster.jpg" />\n  </head>`));
console.log(`route-meta: ${pages.length + 1} pages`);
