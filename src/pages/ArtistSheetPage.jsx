import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getArtist } from "../data/artists";
import { artistUrl } from "../lib/routes";
import { useSeo, useNoindex, SITE } from "../lib/seo";
import { track } from "../lib/track";
import logo from "../assets/Logo_Black-Square.webp";

/* One-page artist sheet brands can save as PDF and forward internally.
   Built from the same data as the artist page, so it never needs separate upkeep.
   "save as pdf" opens the browser's print dialog (Save as PDF on every browser). */
export default function ArtistSheetPage() {
  const { slug } = useParams();
  const a = getArtist(slug);
  const proper = a ? a.name.replace(/(^|[\s'-])([a-z])/g, (m, x, y) => x + y.toUpperCase()) : "";
  useSeo({ title: a ? `${proper} one-sheet` : "Artist", description: a ? `${proper} one-sheet, Social Art Group.` : undefined, path: a ? `${artistUrl(a)}/sheet` : "/artists" });
  useNoindex();
  useEffect(() => { if (a) track("one_sheet_view", { artist: a.slug }); }, [a]);
  if (!a) return <Navigate to="/artists" replace />;
  const url = SITE + artistUrl(a);
  const work = a.categories.flatMap((c) => (a.portfolio[c.key] || []).filter((it) => it.src && !/\.(mp4|gif)$/i.test(it.src)).slice(0, 2)).slice(0, 6);
  return (
    <section className="sag-sheet">
      <div className="sag-sheet__bar">
        <Link to={artistUrl(a)}>← back to {a.name}</Link>
        <button type="button" className="sag-pill" onClick={() => { track("one_sheet_print", { artist: a.slug }); window.print(); }}>save as pdf</button>
      </div>
      <article className="sag-sheet__page">
        <header className="sag-sheet__head">
          <img className="sag-sheet__logo" src={logo} alt="Social Art Group" />
          <p>represented by social art group</p>
        </header>
        <div className="sag-sheet__top">
          <img className="sag-sheet__photo" src={a.headshot} alt={proper} />
          <div>
            <h1>{a.name}</h1>
            <p className="sag-sheet__disc">{a.discipline.toLowerCase()}</p>
            {a.bio.map((p, i) => <p key={i} className="sag-sheet__bio">{p}</p>)}
            <dl className="sag-sheet__facts">
              <div><dt>specialties</dt><dd>{a.categories.map((c) => c.label.toLowerCase()).join(", ")}</dd></div>
              <div><dt>available for</dt><dd>{a.availableFor.join(", ")}</dd></div>
            </dl>
          </div>
        </div>
        {work.length > 0 && (
          <div className="sag-sheet__work">
            {work.map((it, i) => <img key={i} src={it.poster || it.src} alt={it.alt || ""} />)}
          </div>
        )}
        <footer className="sag-sheet__foot">
          <div><span>bookings</span>marlene@socialartgroup.com · +1 917 513 7555</div>
          <div><span>portfolio</span>{url.replace("https://", "")}</div>
        </footer>
      </article>
    </section>
  );
}
