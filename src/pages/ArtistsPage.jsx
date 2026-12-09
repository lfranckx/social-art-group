import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion, useMotionValue, useSpring } from "framer-motion";
import { ARTISTS, DISCIPLINES } from "../data/artists";
import { artistUrl, catSlug } from "../lib/routes";
import "../styles/roster.css";
import { useSeo } from "../lib/seo";

/* SAG roster: sticky discipline list on the left, every discipline's
   names laid out in one horizontal strip that slides to the active one.
   SAG upgrade: counts on each discipline + a duotone photo that follows
   the cursor while hovering a name (desktop only). */
export default function ArtistsPage() {
  useSeo({ title: "Artists", description: "The Social Art Group roster: hair, color, makeup, barbering and education artists.", path: "/artists" });
  const { hash } = useLocation();
  const navigate = useNavigate();
  const groups = useMemo(
    () => [
      // "all" comes first and is the default view: every artist, A to Z
      { d: "All", list: [...ARTISTS].sort((a, b) => a.name.localeCompare(b.name)) },
      ...DISCIPLINES.map((d) => ({
        d,
        list: ARTISTS.filter((a) => a.discipline === d).sort((a, b) => a.name.localeCompare(b.name)),
      })).filter((g) => g.list.length),
    ],
    []
  );
  // active discipline lives in the URL hash (#hair, #color) so it's shareable
  const fromHash = groups.findIndex((g) => catSlug(g.d) === hash.slice(1));
  const active = fromHash > -1 ? fromHash : 0;
  const pick = (i) => navigate(`#${catSlug(groups[i].d)}`, { replace: true });

  // cursor-follow preview
  const [hover, setHover] = useState(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 30 });
  const y = useSpring(my, { stiffness: 300, damping: 30 });
  const onMove = (e) => { mx.set(e.clientX + 24); my.set(e.clientY - 120); };

  /* Reference layout: names run down in columns of 16, then wrap into the
     next column; each discipline's block is as wide as its columns. */
  const COLW = 236, GROUP_GAP = 0;
  // "all" runs in columns of 8 (24 artists = 3 even columns); disciplines in one column of up to 18
  const rowsOf = (g) => (g.d === "All" ? Math.ceil(g.list.length / Math.ceil(g.list.length / 8)) : 18);
  const colW = (g) => (g.d === "All" ? 300 : COLW);
  const widths = groups.map((g) => Math.ceil(g.list.length / rowsOf(g)) * colW(g) + GROUP_GAP);
  const offset = widths.slice(0, active).reduce((a, b) => a + b, 0);

  return (
    <section className={`sag-roster ${active === 0 ? "is-all" : ""}`} onMouseMove={onMove}>
      <h1 className="sag-sr">Our artists: hair stylists, colorists, makeup artists and educators</h1>
      <nav className="sag-roster__cats" aria-label="Disciplines">
        {groups.map((g, i) => (
          <button
            key={g.d}
            className={`sag-roster__cat sag-label ${i === active ? "is-active" : ""}`}
            onClick={() => pick(i)}
            aria-pressed={i === active}
          >
            {g.d.toLowerCase()}
            <span className="sag-roster__dash" aria-hidden="true" />
          </button>
        ))}
      </nav>

      <div className="sag-roster__viewport">
        <Motion.div
          className="sag-roster__track"
          animate={{ x: -offset }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {groups.map((g, i) => (
            <ul key={g.d} className={`sag-roster__col ${i === active ? "is-active" : ""}`} aria-label={g.d} style={{ width: widths[i], gridAutoColumns: colW(g), gridTemplateRows: `repeat(${Math.min(rowsOf(g), g.list.length)}, 33px)` }}>
              {g.list.map((a) => (
                <li key={a.slug}>
                  <Link
                    to={artistUrl(a)}
                    tabIndex={i === active ? 0 : -1}
                    onMouseEnter={() => setHover(a)}
                    onMouseLeave={() => setHover(null)}
                  >
                    {/* phones have no hover preview, so each name carries a small portrait */}
                    <img className="sag-roster__thumb" src={a.headshot} alt="" loading="lazy" aria-hidden="true" />
                    <span>{a.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </Motion.div>
      </div>

      <AnimatePresence>
        {hover && (
          <Motion.div
            key={hover.slug}
            className="sag-roster__preview sag-duotone"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            aria-hidden
          >
            <img src={hover.headshot} alt="" />
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
