import React from "react";
import { Link } from "react-router-dom";
import { Reveal, SplitText } from "../components/motion/Reveal";
import Collage from "../components/Collage";
import Partners from "../components/Partners";
import { collage } from "../data/placeholders";
import "../styles/home.css";

/* /partnerships — the brands door. Placeholder copy until SAG confirms
   what they want to say to brands. */
export default function PartnershipsPage() {
  return (
    <div className="sag-partner-page">
      <header className="sag-partner-page__intro">
        <SplitText text="partnerships." className="sag-display" />
        <Reveal delay={0.15}>
          <p>Placeholder: how brands work with SAG artists — campaigns, education, events and content. Final copy from SAG.</p>
          <Link className="sag-pill" to="/?type=partnership#contact">start a partnership</Link>
        </Reveal>
      </header>
      <Collage items={collage(3, 4)} />
      <Partners />
    </div>
  );
}
