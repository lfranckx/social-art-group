import React from "react";
import { Link } from "react-router-dom";
import { Reveal, SplitText } from "../components/motion/Reveal";
import { ARTISTS } from "../data/artists";
import { artistUrl } from "../lib/routes";
import { useSeo } from "../lib/seo";
import { track } from "../lib/track";

/* Two doors from the homepage ("start here: artists | brands"), per the Dec 2
   call: each audience gets its own pitch, the services that matter to them and
   a form preset to their category. Copy is SAMPLE copy until the deck lands. */
const CONTENT = {
  brands: {
    path: "/brand-partnerships", form: "brand",
    title: "for brands", seo: "Brand Partnerships with Beauty Artists",
    intro: "Work with the artists, educators and creators beauty audiences already trust. We match your brand with the right talent, then run the partnership end to end.",
    points: [
      ["talent partnerships", "campaigns, ambassadorships and launches with artists whose work and audience fit your brand."],
      ["education + events", "classes, stage education and activations, built and staffed by working artists."],
      ["content + creative", "creative direction and content production that looks like the industry, because it's made by it."],
      ["strategy", "brand positioning, offer and go-to-market support for beauty and pro brands."],
    ],
    showRoster: true, cta: "start a brand partnership",
  },
  artists: {
    path: "/artist-management", form: "creator",
    title: "for artists", seo: "Artist Management for Beauty Pros",
    intro: "Representation for artists, educators and creators who want a career, not just bookings. We build your positioning, your partnerships and your platform with you.",
    points: [
      ["representation + management", "a long-term plan, negotiated opportunities and someone in your corner on every deal."],
      ["brand partnerships", "introductions to the brands that fit your work, and deals that respect it."],
      ["education + speaking", "turning what you know into classes, stages and curriculum."],
      ["platform growth", "content strategy and creative support that builds authority, not just followers."],
    ],
    showRoster: false, cta: "apply for representation",
  },
};

export default function AudiencePage({ who }) {
  const c = CONTENT[who];
  useSeo({ title: c.seo, description: c.intro, path: c.path });
  const featured = ARTISTS.slice(0, 6);
  return (
    <div className="sag-aud">
      <header className="sag-aud__head">
        <SplitText as="h1" text={`${c.title}.`} className="sag-display sag-aud__title" />
        <Reveal delay={0.1}><p className="sag-aud__intro">{c.intro}</p></Reveal>
      </header>
      <ul className="sag-aud__points">
        {c.points.map(([h, t], i) => (
          <Reveal as="li" key={h} delay={i * 0.06} className="sag-aud__point">
            <h2>{h}</h2>
            <p>{t}</p>
          </Reveal>
        ))}
      </ul>
      {c.showRoster && (
        <section className="sag-aud__roster" aria-label="Featured artists">
          <h2 className="sag-display sag-aud__sub">our artists.</h2>
          <div className="sag-aud__grid">
            {featured.map((a) => (
              <Link key={a.slug} to={artistUrl(a)} className="sag-aud__card">
                <img src={a.headshot} alt={`${a.name}, ${a.discipline.toLowerCase()}`} loading="lazy" />
                <span>{a.name}</span>
              </Link>
            ))}
          </div>
          <Link to="/artists" className="sag-more sag-aud__all">see the full roster</Link>
        </section>
      )}
      <section className="sag-aud__cta">
        <Link className="sag-pill" to={`/contact?for=${c.form}`} onClick={() => track("audience_cta", { who })}>{c.cta}</Link>
      </section>
    </div>
  );
}
