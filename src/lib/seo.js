import { useEffect } from "react";

/* Per-page title, description, Open Graph tags and JSON-LD.
   The SPA has one index.html, so each page sets its own tags on mount. */
export const SITE = "https://socialartgroup.com";
const DEFAULT_IMG = `${SITE}/hero-poster.jpg`;

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

export function useSeo({ title, description, path = "/", image = DEFAULT_IMG, jsonLd }) {
  useEffect(() => {
    const full = title ? `${title} | Social Art Group` : "Social Art Group | A Creative Management Agency";
    document.title = full;
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }
    setMeta("property", "og:title", full);
    setMeta("name", "twitter:title", full);
    setMeta("property", "og:url", SITE + path);
    setMeta("property", "og:image", image);
    let canon = document.head.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute("href", SITE + path);
    let ld = document.getElementById("page-jsonld");
    if (jsonLd) {
      if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "page-jsonld"; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) ld.remove();
  }, [title, description, path, image, jsonLd]);
}

/* keep a page out of search results (404, thank-you, print sheets) */
export function useNoindex() {
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
}
