import { srcSet } from "../lib/srcset";
import React from "react";
import { Reveal, SplitText } from "../components/motion/Reveal";
import { STOCK } from "../data/placeholders";
import Services from "../components/Services";
import { useSeo } from "../lib/seo";

/* /agency — SAG layout: centred 499×661 cover, Didot title over it,
   33px copy below, hairline between blocks. Mission block cut per Dec 2
   call; services list kept (notes). Copy is placeholder/current SAG copy. */
const BLOCKS = [
  { id: "who-we-are", title: "who we are", img: STOCK.who, copy: [
    "We’re not redefining the agency model — we’re replacing it. We don’t just represent talent; we elevate it.",
    "We merge creative services, strategic direction, and intentional career development into a unified powerhouse built for modern creators and culturally driven brands.",
  ]},
  { id: "how-we-work", title: "how we work", img: STOCK.how, copy: [
    "Representation, strategy, and creative converge here to shape work that resonates, careers that rise, and partnerships that move culture forward.",
    "Day to day, we act as agents, strategists and creative partners: shaping each artist's positioning, negotiating the right opportunities and producing work that holds up long after the campaign ends.",
  ]},
  { id: "where-were-going", title: "where we're going", img: STOCK.what, copy: [
    "We're building the agency the beauty industry has been missing: one that treats artists as brands, brands as partners, and education as the engine for both.",
  ]},
];

export default function AgencyPage() {
  useSeo({ title: "Agency", description: "Who Social Art Group is, how we work and the services we offer artists and brands.", path: "/agency" });
  return (
    <div className="sg-agency">
      <h1 className="sag-sr">Social Art Group: creative management agency for beauty artists</h1>
      {BLOCKS.map((b, i) => (
        <section key={b.id} id={b.id} className={`sg-agency__block ${i % 2 ? "is-flip" : ""}`}>
          <div className="sg-agency__cover">
            <img src={b.img} srcSet={srcSet(b.img)} sizes="(max-width: 900px) 80vw, 440px" alt="" loading="lazy" />
            <SplitText as="h2" text={`${b.title}.`} className="sg-agency__title" />
          </div>
          <div className="sg-agency__copy">
            <p className="sag-label sg-agency__n">0{i + 1} / 0{BLOCKS.length}</p>
            {b.copy.map((p, k) => <Reveal key={k} delay={k * 0.08}><p>{p}</p></Reveal>)}
          </div>
        </section>
      ))}
      <div className="sg-agency__services"><Services /></div>
    </div>
  );
}
