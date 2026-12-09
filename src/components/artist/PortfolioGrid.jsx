import React from "react";
import { motion as Motion } from "framer-motion";

/* SAG justified rows: every image keeps its ratio, rows share one
   height and fill the full width (flex-grow by ratio). Click → lightbox. */
export default function PortfolioGrid({ items, onOpen }) {
  return (
    <div className="sag-jgrid">
      {items.map((it, i) => {
        const r = it.ratio || (i % 3 === 1 ? 1.5 : 0.75);
        return (
          <Motion.button
            key={i}
            className="sag-jgrid__item"
            style={{ flexGrow: r, flexBasis: `calc(var(--row) * ${r})` }}
            onClick={() => onOpen(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 5) * 0.06 }}
          >
            <img src={it.src} alt={it.alt} loading="lazy" decoding="async" />
          </Motion.button>
        );
      })}
      <span className="sag-jgrid__fill" />
    </div>
  );
}
