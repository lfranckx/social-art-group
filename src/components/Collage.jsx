import React from "react";
import ScrollFocus from "./motion/ScrollFocus";
import Placeholder from "./Placeholder";
import "../styles/collage.css";

/* Scattered editorial collage. Items cycle through preset slots
   (width, side, vertical overlap, drift) so any number of items
   produces the staggered A-Frame rhythm without hand-placing each one.
   Each item: { src?, alt?, caption? }. No src = placeholder block. */
const SLOTS = [
  { w: 36, left: 4,  ratio: "4 / 5", overlap: 0,  drift: [-120, 90] },
  { w: 40, left: 52, ratio: "4 / 5", overlap: 22, drift: [60, 40] },
  { w: 30, left: 14, ratio: "3 / 4", overlap: 6,  drift: [-40, 110] },
  { w: 46, left: 50, ratio: "3 / 2", overlap: 14, drift: [120, -30] },
  { w: 34, left: 8,  ratio: "4 / 5", overlap: 4,  drift: [-90, 60] },
  { w: 38, left: 56, ratio: "4 / 5", overlap: 26, drift: [80, 70] },
];

export default function Collage({ items = [], id, className = "" }) {
  return (
    <section id={id} className={`sag-collage ${className}`} aria-label="Selected work">
      {items.map((it, i) => {
        const s = SLOTS[i % SLOTS.length];
        return (
          <ScrollFocus
            key={i}
            drift={s.drift}
            className="sag-collage__item"
            style={{ "--w": `${s.w}%`, "--left": `${s.left}%`, "--overlap": `${s.overlap}vh` }}
          >
            {it.src ? (
              <figure className="sag-duotone sag-collage__frame" style={{ aspectRatio: s.ratio }}>
                <img src={it.src} alt={it.alt || ""} loading="lazy" decoding="async" />
                {it.caption && <figcaption className="sag-collage__cap sag-label">{it.caption}</figcaption>}
              </figure>
            ) : (
              <Placeholder ratio={s.ratio} label={it.caption || "collage image"} tone={i % 4} />
            )}
          </ScrollFocus>
        );
      })}
    </section>
  );
}
