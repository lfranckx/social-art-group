import React from "react";
import { Reveal } from "./motion/Reveal";
import "../styles/artists.css";

/* Brand partners as listed on the Social Art House site ("Our Brand Partners",
   archived Mar 2025). Names only for now; swap in logo files from SAG when
   they send them: { name: "Redken", logo: importedSvgOrPng } */
const PARTNERS = [
  "L'Oréal Professionnel", "Redken", "Kérastase", "Dyson", "Matrix", "Joico", "Goldwell", "Mizani",
  "Keune", "Bumble and bumble", "Ouidad", "L'Oréal Paris", "René Furterer", "Malibu C", "Samsung", "FROMM",
  "Milady", "Beauty Quest Group", "Jeli", "Behind the Chair", "Modern Salon", "American Salon", "Salon Evo",
  "America's Beauty Show", "Premiere Show Group", "Textured Hair Elevated", "Texture Style Awards", "Global Artistry Council",
];

export default function Partners() {
  const row = [...PARTNERS, ...PARTNERS]; // duplicated for a seamless marquee loop
  return (
    <section id="partners" className="sag-partners" aria-label="Partners">
      <Reveal as="h2" className="sag-section-title sag-partners__title">
        partners
      </Reveal>
      <div className="sag-marquee">
        <div className="sag-marquee__track">
          {row.map((p, i) =>
            p.logo ? (
              <img key={i} src={p.logo} alt={p.name} />
            ) : (
              <span key={i} className="sag-marquee__item" aria-hidden={i >= PARTNERS.length || undefined}>{p}</span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
