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
    image: `${SITE}/og/${a.slug}.jpg`,
    artist: a,
  })),
];

const ORG = {
  "@type": "Organization", "@id": `${SITE}/#org`, name: "Social Art Group", url: SITE,
  logo: `${SITE}/sag-logo.png`, email: "marlene@socialartgroup.com", telephone: "+1-917-513-7555",
  description: "Creative management agency representing artists, educators and creators in beauty.",
  sameAs: ["https://www.instagram.com/socialartgroup/"],
  address: { "@type": "PostalAddress", streetAddress: "1070 Norumbega Dr.", addressLocality: "Monrovia", addressRegion: "CA", postalCode: "91016", addressCountry: "US" },
};
function ldFor(p) {
  const graph = [ORG, { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Social Art Group", publisher: { "@id": `${SITE}/#org` } }];
  if (p.artist) {
    const a = p.artist, name = proper(a.name);
    graph.push({
      "@type": "Person", name, url: SITE + p.path, image: p.image,
      jobTitle: `${a.discipline} artist`, worksFor: { "@id": `${SITE}/#org` },
      knowsAbout: (a.categories || []).map((c) => c.label),
    });
    graph.push({ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Artists", item: `${SITE}/artists` },
      { "@type": "ListItem", position: 2, name: a.discipline, item: `${SITE}/artists#${cat(a.discipline)}` },
      { "@type": "ListItem", position: 3, name, item: SITE + p.path },
    ] });
  }
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}
const ogExtra = (p) => `  <meta property="og:image" content="${esc(p.image || SITE + "/hero-poster.jpg")}" />
    <meta property="og:image:alt" content="${esc(p.title)}, Social Art Group" />
    <meta property="og:site_name" content="Social Art Group" />
    ${p.image ? '<meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    ' : ""}${ldFor(p)}
  `;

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
  h = h.replace("</head>", `${ogExtra(p)}</head>`);
  mkdirSync(`dist${p.path}`, { recursive: true });
  writeFileSync(`dist${p.path}/index.html`, h);
}
// homepage also gets an og:image
writeFileSync("dist/index.html", base.replace("</head>", `${ogExtra({ title: "Social Art Group", path: "/" })}</head>`));
// thank-you: own file so crawlers see noindex without running JS
mkdirSync("dist/thank-you", { recursive: true });
writeFileSync("dist/thank-you/index.html", base.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`).replace(/<title>[^<]*<\/title>/, "<title>Thank you | Social Art Group</title>"));
console.log(`route-meta: ${pages.length + 1} pages`);
