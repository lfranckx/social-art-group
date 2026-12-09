import React from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/motion/Reveal";
import Partners from "../components/Partners";
import { useSeo } from "../lib/seo";

/* /partnerships — SAG layout: narrow 592px intro column, then an
   auto-scrolling strip of 284×504 tiles captioned "ARTIST X BRAND",
   then SAG's partner logos (Dec 2 notes). Copy + pairings are placeholders. */
const SRC = ["portrait-1","editorial-2","portrait-3","salon-1","portrait-5","editorial-1","redcarpet-1","portrait-4"];
const BRANDS = ["Brand One","Brand Two","Brand Three","Brand Four","Brand Five","Brand Six","Brand Seven","Brand Eight"];
const TILES = SRC.map((f, i) => ({ src: `/placeholders/${f}.webp`, cap: `SAG artist x ${BRANDS[i]}` }));

export default function PartnershipsPage() {
  useSeo({ title: "Partnerships", description: "How brands partner with Social Art Group artists on campaigns, education, events and content.", path: "/partnerships" });
  return (
    <div className="sg-partner">
      <div className="sg-partner__intro">
        <Reveal><p>Placeholder: our Partnerships Division connects brands with SAG artists for campaigns, education, events and content that feel authentic to both sides.</p></Reveal>
        <Reveal delay={0.08}><p>Placeholder: we build long-term collaborations, not one-off posts — matching each brand with the artists whose work and audience fit.</p></Reveal>
        <Reveal delay={0.16}><p>Placeholder: from strategy to delivery, SAG manages the partnership end to end. <Link to="/contact?type=partnership">Start a partnership</Link>.</p></Reveal>
      </div>
      <div className="sg-partner__strip" aria-label="Featured partnerships">
        <div className="sg-partner__track">
          {[...TILES, ...TILES].map((t, i) => (
            <figure key={i} className="sg-partner__tile" aria-hidden={i >= TILES.length || undefined}>
              <img src={t.src} alt="" loading="lazy" />
              <figcaption>{t.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Partners />
    </div>
  );
}
