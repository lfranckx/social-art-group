import React from "react";
import { Reveal } from "./motion/Reveal";
import "../styles/artists.css";

/* PLACEHOLDER: swap names for logo images once SAG sends them:
   { name: "Brand", logo: importedSvgOrPng } */
const PARTNERS = ["Partner One", "Partner Two", "Partner Three", "Partner Four", "Partner Five", "Partner Six"];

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
              <span key={i} className="sag-marquee__item">{p}</span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
