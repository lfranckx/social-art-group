import React from "react";
import { Link } from "react-router-dom";
import ScrollFocus from "../motion/ScrollFocus";
import { Reveal } from "../motion/Reveal";
import Placeholder from "../Placeholder";

/* A-Frame "Who We Are" block: narrow portrait card with the title laid
   over it, one line of copy, a hairline rule and a small "read more". */
export default function StoryBlock({ title, text, to, img, tone = 0, align = "left" }) {
  return (
    <section className={`sag-story sag-story--${align}`}>
      <ScrollFocus className="sag-story__card" drift={[align === "left" ? -40 : 40, 50]} peak={1}>
        <div className="sag-story__media sag-duotone">
          {img ? <img src={img} alt="" loading="lazy" /> : <Placeholder ratio="3 / 4" label={title} tone={tone} />}
          <h2 className="sag-display sag-story__title">{title}</h2>
        </div>
      </ScrollFocus>
      <Reveal className="sag-story__body">
        <p>{text}</p>
        <hr />
        <Link to={to} className="sag-label sag-story__more">read more</Link>
      </Reveal>
    </section>
  );
}
