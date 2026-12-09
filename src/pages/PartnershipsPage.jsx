import React, { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Reveal } from "../components/motion/Reveal";
import Partners from "../components/Partners";
import { useSeo } from "../lib/seo";

/* /partnerships — SAG layout: narrow 592px intro column, then an
   auto-scrolling strip of 284×504 tiles captioned "ARTIST X BRAND",
   then SAG's partner logos (Dec 2 notes). Copy + pairings are placeholders. */
const SRC = ["portrait-1","editorial-2","portrait-3","salon-1","portrait-5","editorial-1","redcarpet-1","portrait-4"];
// real SAG / Social Art House brand partners; photos stay placeholders until SAG sends campaign shots
const BRANDS = ["L'Oréal Professionnel","Redken","Kérastase","Dyson","Matrix","Joico","Goldwell","Mizani"];
/* Each tile can carry a case study: { brief, work, result } (plain sentences).
   Tiles with a case study open it in a panel; tiles without one stay static. */
const TILES = SRC.map((f, i) => ({ src: `/placeholders/${f}.webp`, cap: `SAG x ${BRANDS[i]}`, story: null }));

function CaseStudy({ t, onClose }) {
  return (
    <Motion.div className="sag-case" role="dialog" aria-modal="true" aria-label={t.cap}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <Motion.div className="sag-case__panel" initial={{ y: 30 }} animate={{ y: 0 }} onClick={(e) => e.stopPropagation()}>
        <img src={t.src} alt="" />
        <div className="sag-case__copy">
          <h2 className="sag-display">{t.cap}.</h2>
          {[["the brief", t.story.brief], ["what we did", t.story.work], ["the result", t.story.result]].filter(([, v]) => v).map(([h, v]) => (
            <div key={h}><h3>{h}</h3><p>{v}</p></div>
          ))}
          <Link className="sag-pill" to="/contact?for=brand">start a partnership</Link>
        </div>
        <button className="sag-case__x" onClick={onClose} aria-label="Close">×</button>
      </Motion.div>
    </Motion.div>
  );
}

export default function PartnershipsPage() {
  const [open, setOpen] = useState(null);
  useSeo({ title: "Partnerships", description: "How brands partner with Social Art Group artists on campaigns, education, events and content.", path: "/partnerships" });
  return (
    <div className="sg-partner">
      <h1 className="sag-sr">Brand partnerships with beauty artists</h1>
      <div className="sg-partner__intro">
        <Reveal><p>Our partnerships division connects brands with SAG artists for campaigns, education, events and content that feel authentic to both sides.</p></Reveal>
        <Reveal delay={0.08}><p>We build long-term collaborations, not one-off posts — matching each brand with the artists whose work and audience fit.</p></Reveal>
        <Reveal delay={0.16}><p>From strategy to delivery, SAG manages the partnership end to end. <Link to="/contact?for=brand">Start a partnership</Link>.</p></Reveal>
      </div>
      <div className="sg-partner__strip" aria-label="Featured partnerships">
        <div className="sg-partner__track">
          {[...TILES, ...TILES].map((t, i) => (
            <figure key={i} className={`sg-partner__tile ${t.story ? "has-story" : ""}`} aria-hidden={i >= TILES.length || undefined}
              onClick={t.story ? () => setOpen(t) : undefined}>
              <img src={t.src} alt="" loading="eager" decoding="async" />
              <figcaption>{t.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Partners />
      <AnimatePresence>{open && <CaseStudy t={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
