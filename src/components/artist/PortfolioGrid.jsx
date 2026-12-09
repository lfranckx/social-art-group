import React, { useState } from "react";
import { motion as Motion } from "framer-motion";

/* Masonry grid (CSS columns). 3 cols desktop / 2 tablet / 1 mobile —
   SAG has 2–6 works per artist, so bigger tiles than A-Frame's 5 cols.
   Click opens the lightbox. Each item: { src, alt, caption? } */
export default function PortfolioGrid({ items, onOpen, limit = 9 }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, limit);
  return (
    <>
      <div className="sag-pgrid">
        {shown.map((it, i) => (
          <Motion.button
            key={i}
            className="sag-pgrid__item"
            onClick={() => onOpen(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
          >
            <img src={it.src} alt={it.alt} loading="lazy" decoding="async" />
            {it.caption && <span className="sag-pgrid__cap sag-label">{it.caption}</span>}
          </Motion.button>
        ))}
      </div>
      {items.length > limit && (
        <button className="sag-showmore sag-label" onClick={() => setOpen((v) => !v)}>
          {open ? "show less" : `show all (${items.length})`}
        </button>
      )}
    </>
  );
}
