import ShareBar from "../components/artist/ShareBar";
import { track } from "../lib/track";
import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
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
import { useSeo, SITE } from "../lib/seo";
import { artistUrl } from "../lib/routes";

const FIXED = ["biography", "video", "social"];

const ORDERED = [...ARTISTS].sort((a, b) => a.discipline.localeCompare(b.discipline) || a.name.localeCompare(b.name));
const nextOf = (a) => ORDERED[(ORDERED.findIndex((x) => x.slug === a.slug) + 1) % ORDERED.length];

export default function ArtistPage() {
  const { slug, category } = useParams();
  const artist = getArtist(slug);
  const wrongCat = artist && category !== artistUrl(artist).split("/")[2];
  const sections = useMemo(() => (artist ? sectionsFor(artist) : []), [artist]);
  const [current, setCurrent] = useState(sections[0]?.key);
  const [lb, setLb] = useState({ items: [], index: null });
  const path = artist ? artistUrl(artist) : "/artists";
  // names are stored lowercase for the design; search results get proper case
  const proper = artist ? artist.name.replace(/(^|[\s'-])([a-z])/g, (m, a, b) => a + b.toUpperCase()) : "";
  const jsonLd = useMemo(() => artist && ({
    "@context": "https://schema.org", "@type": "Person", name: proper, jobTitle: `${artist.discipline} artist`,
    url: SITE + path, image: SITE + artist.headshot,
    worksFor: { "@type": "Organization", name: "Social Art Group", url: SITE },
    sameAs: [artist.instagram, artist.tiktok, artist.facebook].filter((u) => u && /\.com\/./.test(u)),
  }), [artist, path, proper]);
  useSeo({ title: proper || undefined, description: artist ? `${proper}, ${artist.discipline.toLowerCase()} artist represented by Social Art Group. Portfolio, biography and bookings.` : undefined, path, image: artist ? `${SITE}/og/${artist.slug}.jpg` : undefined, jsonLd });

  useEffect(() => {
    if (!artist) return;
    const els = sections.map((s) => document.getElementById(`sec-${s.key}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id.slice(4))),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [artist, sections]);

  if (!artist) return <Navigate to="/artists" replace />;
  if (wrongCat) return <Navigate to={artistUrl(artist)} replace />;

  const go = (key) => {
    const el = document.getElementById(`sec-${key}`);
    const l = getLenis();
    l ? l.scrollTo(el, { offset: -90 }) : el?.scrollIntoView({ behavior: "smooth" });
  };

  const body = (key) => {
    if (key === "biography")
      return (
        <div className="sag-abio">
          <div className="sag-abio__text">
            {artist.bio.map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
          </div>
          <dl className="sag-abio__facts">
            <div><dt>discipline</dt><dd>{artist.discipline.toLowerCase()}</dd></div>
            <div><dt>represented by</dt><dd>social art group</dd></div>
            <div><dt>available for</dt><dd>{artist.availableFor.join(", ")}</dd></div>
            <Link className="sag-pill sag-abio__btn" to={`/contact?artist=${artist.slug}&type=booking`} onClick={() => track("enquire_click", { artist: artist.slug, type: "booking", from: "bio" })}>enquire</Link>
            <ShareBar artist={artist} url={SITE + path} name={proper} />
          </dl>
        </div>
      );
    if (!FIXED.includes(key)) {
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
              <h2 id={`h-${s.key}`} className="sag-sr">{s.label.toLowerCase()}.</h2>
              {body(s.key)}
            </section>
          ))}
        </div>
      </div>
      <ArtistCTA artist={artist} />
      {/* next artist in the same discipline (wraps to the next discipline at the end) */}
      <NextArtist artist={nextOf(artist)} />
      <Lightbox
        items={lb.items}
        index={lb.index}
        onClose={() => setLb((s) => ({ ...s, index: null }))}
        onIndex={(i) => setLb((s) => ({ ...s, index: i }))}
      />
    </article>
  );
}
