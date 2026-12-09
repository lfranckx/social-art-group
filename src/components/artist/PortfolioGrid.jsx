import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { isVideo, isEmbed } from "./media";

/* Justified rows like the reference: every row runs edge to edge with one
   shared height, so there are no empty gaps at the end of a section.
   Items are split into balanced rows of at most 5 (7 → 4+3, 6 → 3+3),
   so a lone image never ends up on its own row.
   Collapsed to 2 rows with "show more / show less", as on the reference. */
const MAX_PER_ROW = 5;
const LIMIT = 10;
const ratioOf = (it, i) => it.ratio || (i % 3 === 1 ? 1.5 : 0.75);

function balancedRows(items) {
  const rows = Math.ceil(items.length / MAX_PER_ROW);
  const base = Math.floor(items.length / rows);
  let extra = items.length % rows;
  const out = [];
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const n = base + (extra-- > 0 ? 1 : 0);
    out.push(items.slice(k, k + n).map((it, j) => ({ it, i: k + j })));
    k += n;
  }
  return out;
}

export default function PortfolioGrid({ items, onOpen }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, LIMIT);
  return (
    <>
      <div className="sag-jgrid">
        {balancedRows(shown).map((row, r) => {
          const sum = row.reduce((s, { it, i }) => s + ratioOf(it, i), 0);
          return (
            <div key={r} className="sag-jgrid__row" style={{ aspectRatio: `${sum} / 1`, maxHeight: "var(--rowmax)" }}>
              {row.map(({ it, i }) => (
                <Motion.button
                  key={i}
                  className="sag-jgrid__item"
                  style={{ flex: `${ratioOf(it, i)} 1 0` }}
                  onClick={() => onOpen(i)}
                  aria-label={`Open ${it.alt || "item"} (${i + 1} of ${items.length})`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 5) * 0.06 }}
                >
                  {isVideo(it) ? (
                    <video src={it.src} poster={it.poster} muted loop autoPlay playsInline preload="metadata" aria-label={it.alt} />
                  ) : (
                    <img src={isEmbed(it) ? it.poster : it.src} alt={it.alt} loading="lazy" decoding="async" />
                  )}
                  {(isVideo(it) || isEmbed(it)) && <span className="sag-jgrid__play" aria-hidden="true">▶</span>}
                  {/* optional credit: client / publication / photographer */}
                  {it.caption && <span className="sag-jgrid__cap">{it.caption}</span>}
                </Motion.button>
              ))}
            </div>
          );
        })}
      </div>
      {items.length > LIMIT && (
        <button className="sag-showmore" onClick={() => setOpen((v) => !v)}>
          {open ? "show less" : "show more"}
        </button>
      )}
    </>
  );
}
