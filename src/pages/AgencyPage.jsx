import React from "react";
import { Reveal, SplitText } from "../components/motion/Reveal";
import { STOCK } from "../data/placeholders";
import Services from "../components/Services";
import "../styles/home.css";

/* /agency — A-Frame's grey page: portrait + title left, copy right,
   hairline between sections. Anchors match the homepage "read more" links.
   Copy is SAG's current site copy; swap when the new deck lands. */
const BLOCKS = [
  {
    id: "who-we-are",
    title: "who we are.",
    img: STOCK.who,
    copy: [
      "We’re not redefining the agency model — we’re replacing it. We don’t just represent talent; we elevate it.",
      "We merge creative services, strategic direction, and intentional career development into a unified powerhouse built for modern creators and culturally driven brands.",
    ],
  },
  {
    id: "how-we-work",
    title: "how we work.",
    img: STOCK.how,
    copy: [
      "Representation, strategy, and creative converge here to shape work that resonates, careers that rise, and partnerships that move culture forward.",
      "Placeholder: a second paragraph on how SAG works with artists and brands. Final copy from the new deck.",
    ],
  },
];

export default function AgencyPage() {
  return (
    <div className="sag-agency">
      {BLOCKS.map((b) => (
        <section key={b.id} id={b.id} className="sag-agency__block">
          <div className="sag-agency__media sag-duotone">
            <img src={b.img} alt="" loading="lazy" style={{ aspectRatio: "3 / 4" }} />
            <SplitText as="h2" text={b.title} className="sag-display sag-agency__title" />
          </div>
          <div className="sag-agency__copy">
            {b.copy.map((p, k) => <Reveal key={k} delay={k * 0.08}><p>{p}</p></Reveal>)}
          </div>
        </section>
      ))}
      <div id="services"><Services /></div>
    </div>
  );
}
