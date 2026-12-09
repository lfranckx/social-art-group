import { srcSet } from "../lib/srcset";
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
const TYPES = ["campaign","education","stage","content","campaign","education","ambassador","content"];
const TILES = SRC.map((f, i) => ({ src: `/placeholders/${f}.webp`, brand: BRANDS[i], type: TYPES[i], cap: `SAG x ${BRANDS[i]}`, story: null }));

const STEPS = [
  ["match", "We learn the brand, the product and the audience, then shortlist artists whose work and following genuinely fit."],
  ["build", "Together we shape the partnership: campaigns, education, stage time, content or ambassador roles, with clear deliverables."],
  ["deliver", "SAG runs it end to end, from contracts and scheduling to production, and reports back on what it achieved."],
];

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
    <div className="sg-partner pp">
      <section className="pp-hero">
        <div className="pp-hero__title">
          <p className="sag-label">brand partnerships</p>
          <h1 className="sag-display">partnerships.</h1>
        </div>
        <div className="pp-hero__copy">
          <Reveal><p className="pp-lead">We connect brands with the artists, educators and creators the professional beauty industry already trusts.</p></Reveal>
          <Reveal delay={0.08}><p>Campaigns, education, events and content that feel authentic to both sides. We build long-term collaborations, not one-off posts, and manage every partnership end to end.</p></Reveal>
          <Reveal delay={0.16}><Link className="sag-pill pp-pill" to="/contact?for=brand">start a partnership</Link></Reveal>
        </div>
      </section>

      <p className="sag-label pp-strip-label">selected collaborations</p>
      <div className="sg-partner__strip" aria-label="Featured partnerships">
        <div className="sg-partner__track">
          {[...TILES, ...TILES].map((t, i) => (
            <figure key={i} className={`sg-partner__tile ${t.story ? "has-story" : ""}`} aria-hidden={i >= TILES.length || undefined}
              onClick={t.story ? () => setOpen(t) : undefined}>
              <img src={t.src} srcSet={srcSet(t.src)} sizes="(max-width: 760px) 70vw, 320px" alt="" loading="eager" decoding="async" />
              <figcaption><span className="pp-tile__x">sag x</span><span className="pp-tile__brand">{t.brand}</span><span className="pp-tile__type">{t.type}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>

      <section className="pp-how" aria-labelledby="pp-how-t">
        <h2 id="pp-how-t" className="sag-display pp-h2">how it works.</h2>
        <ol className="pp-steps">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="pp-step">
              <span className="pp-step__n">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Partners />

      <section className="pp-cta">
        <h2 className="sag-display">have a brand to grow?</h2>
        <p>Tell us about the launch, the audience and the outcome you need. We'll come back with the right artists and a plan.</p>
        <Link className="sag-pill pp-pill pp-pill--light" to="/contact?for=brand">start a partnership</Link>
      </section>

      <AnimatePresence>{open && <CaseStudy t={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
