import React, { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ARTISTS, DISCIPLINES, categoriesFor } from "../data/artists";
import { artistUrl, catSlug } from "../lib/routes";
import { useSeo } from "../lib/seo";

/* Artist roster as cards: photo, name, discipline and the artist's own
   portfolio categories. Filter pills on top (all + each discipline); the
   active filter lives in the URL hash so links like /artists#hair-colorists work. */
export default function ArtistsPage() {
  useSeo({ title: "Artists", description: "The Social Art Group roster: hair, color, makeup, barbering and education artists.", path: "/artists" });
  const { hash } = useLocation();
  const navigate = useNavigate();
  const filters = useMemo(() => ["All", ...DISCIPLINES.filter((d) => ARTISTS.some((a) => a.discipline === d))], []);
  const slugOf = (d) => (d === "All" ? "all" : catSlug(d));
  const active = filters.find((d) => slugOf(d) === hash.slice(1)) || "All";
  const list = useMemo(
    () => ARTISTS.filter((a) => active === "All" || a.discipline === active).sort((a, b) => a.name.localeCompare(b.name)),
    [active]
  );

  return (
    <section className="sag-cards">
      <header className="sag-cards__head">
        <h1 className="sag-display sag-cards__title">our artists.</h1>
        <p className="sag-cards__count">{ARTISTS.length} artists, educators and creators</p>
      </header>

      <nav className="sag-cards__filters" aria-label="Filter by discipline">
        {filters.map((d) => (
          <button
            key={d}
            className={`sag-cards__filter ${d === active ? "is-active" : ""}`}
            aria-pressed={d === active}
            onClick={() => navigate(d === "All" ? "/artists" : `#${slugOf(d)}`, { replace: true })}
          >
            {d.toLowerCase()}
            <span>{d === "All" ? ARTISTS.length : ARTISTS.filter((a) => a.discipline === d).length}</span>
          </button>
        ))}
      </nav>

      <Motion.ul layout className="sag-cards__grid">
        <AnimatePresence mode="popLayout">
          {list.map((a, i) => (
            <Motion.li
              layout
              key={a.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, delay: Math.min(i, 12) * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={artistUrl(a)} className="sag-card">
                <div className="sag-card__img">
                  <img src={a.headshot} alt={`${a.name}, ${a.discipline.toLowerCase()}`} loading="lazy" decoding="async" />
                  <span className="sag-card__go" aria-hidden="true">view portfolio →</span>
                </div>
                <div className="sag-card__meta">
                  <h2 className="sag-card__name">{a.name}</h2>
                  <p className="sag-card__disc">{a.discipline.toLowerCase()}</p>
                  <p className="sag-card__cats">{categoriesFor(a).filter((c) => a.portfolio[c.key]?.length).map((c) => c.label.toLowerCase()).join(" · ")}</p>
                </div>
              </Link>
            </Motion.li>
          ))}
        </AnimatePresence>
      </Motion.ul>
    </section>
  );
}
