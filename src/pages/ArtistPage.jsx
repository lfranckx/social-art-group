import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { getArtist, sectionsFor, ARTISTS } from "../data/artists";
import { getLenis } from "../lib/lenis";
import ArtistHero from "../components/artist/ArtistHero";
import SideNav from "../components/artist/SideNav";
import PortfolioGrid from "../components/artist/PortfolioGrid";
import VideoGrid from "../components/artist/VideoGrid";
import SocialCards from "../components/artist/SocialCards";
import Lightbox from "../components/artist/Lightbox";
import ArtistCTA from "../components/artist/ArtistCTA";
import NextArtist from "../components/artist/NextArtist";
import { Reveal } from "../components/motion/Reveal";
import "../styles/artist-page.css";

const IMAGE_SECTIONS = ["commercial", "editorial", "redCarpet"];

export default function ArtistPage() {
  const { slug } = useParams();
  const artist = getArtist(slug);
  const sections = useMemo(() => (artist ? sectionsFor(artist) : []), [artist]);
  const [current, setCurrent] = useState(sections[0]?.key);
  const [lb, setLb] = useState({ items: [], index: null });

  useEffect(() => {
    if (!artist) return;
    document.title = `${artist.name} | Social Art Group`;
    const els = sections.map((s) => document.getElementById(`sec-${s.key}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id.slice(4))),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [artist, sections]);

  if (!artist) return <Navigate to="/artists" replace />;

  const go = (key) => {
    const el = document.getElementById(`sec-${key}`);
    const l = getLenis();
    l ? l.scrollTo(el, { offset: -90 }) : el?.scrollIntoView({ behavior: "smooth" });
  };

  const idx = ARTISTS.findIndex((a) => a.slug === artist.slug);
  const next = ARTISTS[(idx + 1) % ARTISTS.length];

  const body = (key) => {
    if (key === "biography")
      return (
        <div className="sag-abio">
          {artist.bio.map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
        </div>
      );
    if (IMAGE_SECTIONS.includes(key)) {
      const items = artist.portfolio[key];
      return <PortfolioGrid items={items} onOpen={(i) => setLb({ items, index: i })} />;
    }
    if (key === "video") return <VideoGrid items={artist.portfolio.video} />;
    if (key === "social") return <SocialCards items={artist.topContent?.length ? artist.topContent : artist.portfolio.social} />;
    return null;
  };

  return (
    <article className="sag-artist">
      <ArtistHero artist={artist} />
      <div className="sag-artist__body">
        <SideNav sections={sections} current={current} onGo={go} />
        <div className="sag-artist__sections">
          {sections.map((s) => (
            <section key={s.key} id={`sec-${s.key}`} className="sag-asec" aria-labelledby={`h-${s.key}`}>
              <h2 id={`h-${s.key}`} className="sag-asec__title sag-label">{s.label.toLowerCase()}.</h2>
              {body(s.key)}
            </section>
          ))}
        </div>
      </div>
      <ArtistCTA artist={artist} />
      <NextArtist artist={next} />
      <Lightbox
        items={lb.items}
        index={lb.index}
        onClose={() => setLb((s) => ({ ...s, index: null }))}
        onIndex={(i) => setLb((s) => ({ ...s, index: i }))}
      />
    </article>
  );
}
