// Builds public/sitemap.xml and public/robots.txt from the artist data (runs before every build).
import { writeFileSync } from "node:fs";
import { ARTISTS } from "../src/data/artists.js";
const SITE = "https://socialartgroup.com";
const cat = (d) => d.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const urls = ["/", "/artists", "/agency", "/partnerships", "/contact", "/for-brands", "/for-artists", ...ARTISTS.map((a) => `/artists/${cat(a.discipline)}/${a.slug}`)];
const today = new Date().toISOString().slice(0, 10);
writeFileSync("public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} urls`);
