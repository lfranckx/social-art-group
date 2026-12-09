import React from "react";
import { Reveal } from "./motion/Reveal";
import "../styles/artists.css";

/* Brand partners as listed on the Social Art House site ("Our Brand Partners",
   archived Mar 2025). Shown as big typographic rows until SAG sends logo files;
   to use a logo later: { name: "Redken", logo: importedSvgOrPng }. */
const BRANDS = [
  "L'Oréal Professionnel", "Redken", "Kérastase", "Dyson", "Matrix", "Joico", "Goldwell", "Mizani",
  "Keune", "Bumble and bumble", "Ouidad", "L'Oréal Paris", "René Furterer", "Malibu C", "Samsung", "FROMM",
];
const INDUSTRY = [
  "Behind the Chair", "Modern Salon", "American Salon", "Salon Evo", "Milady", "Beauty Quest Group", "Jeli",
  "America's Beauty Show", "Premiere Show Group", "Textured Hair Elevated", "Texture Style Awards", "Global Artistry Council",
];
const ALL = [...BRANDS, ...INDUSTRY];

function Row({ items, reverse }) {
  const row = [...items, ...items]; // duplicated for a seamless loop
  return (
    <div className={`sag-pw__row ${reverse ? "is-rev" : ""}`} aria-hidden="true">
      <div className="sag-pw__track">
        {row.map((n, i) => (
          <span key={i} className={`sag-pw__name ${i % 2 ? "is-outline" : ""}`}>{n}<i className="sag-pw__dot" /></span>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="sag-pw" aria-labelledby="partners-title">
      <div className="sag-pw__head">
        <Reveal as="p" className="sag-label sag-pw__kicker">trusted by</Reveal>
        <Reveal><h2 id="partners-title" className="sag-display sag-pw__title">partners.</h2></Reveal>
        <Reveal as="p" className="sag-pw__sub">{ALL.length} brands, platforms and stages our artists have worked with.</Reveal>
      </div>
      <Row items={BRANDS} />
      <Row items={INDUSTRY} reverse />
      {/* readable list for screen readers and search engines */}
      <ul className="sag-sr">{ALL.map((n) => <li key={n}>{n}</li>)}</ul>
    </section>
  );
}
