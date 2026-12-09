import { srcSet } from "../lib/srcset";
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
    showRoster: true, rosterTitle: "our artists.", cta: "start a brand partnership",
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
    showRoster: true, rosterTitle: "join the roster.",
    steps: [
      ["apply", "tell us about your work, your audience and where you want your career to go."],
      ["plan", "we meet, then map your positioning, your offers and the brands that fit."],
      ["grow", "we negotiate, produce and manage, so you can focus on the craft."],
    ],
    cta: "apply for representation",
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
      {c.steps && (
        <section className="sag-aud__steps" aria-label="How representation works">
          <h2 className="sag-display sag-aud__sub">how it works.</h2>
          <ol>
            {c.steps.map(([h, t], i) => (
              <Reveal as="li" key={h} delay={i * 0.08}><span>0{i + 1}</span><h3>{h}</h3><p>{t}</p></Reveal>
            ))}
          </ol>
        </section>
      )}
      {c.showRoster && (
        <section className="sag-aud__roster" aria-label="Featured artists">
          <h2 className="sag-display sag-aud__sub">{c.rosterTitle}</h2>
          <div className="sag-aud__grid">
            {featured.map((a) => (
              <Link key={a.slug} to={artistUrl(a)} className="sag-aud__card">
                <img src={a.headshot} srcSet={srcSet(a.headshot)} sizes="(max-width: 760px) 45vw, 160px" alt={`${a.name}, ${a.discipline.toLowerCase()}`} loading="lazy" />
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
