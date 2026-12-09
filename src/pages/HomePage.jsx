import React from "react";
import { Link } from "react-router-dom";
import HeroVideo from "../components/hero/HeroVideo";
import Contact from "../components/Contact";
import Partners from "../components/Partners";
import ScrollFocus from "../components/motion/ScrollFocus";
import { Reveal } from "../components/motion/Reveal";
import "../styles/home-layout.css";

const P = (f) => `/placeholders/${f}.jpg`;

/* Every size and vertical position below is SAG homepage measured at
   1440px with transforms off (Dec 9). Units are "SAG px" and scale with
   the viewport via --u in home-layout.css. Only change: their pairs overlap
   (left image starts at x=216), ours sit at x=64 / right edge 1376 so the
   same widths never touch (min gap 45px). */
const PAIRS = [
  { y: 1500, l: { w: 686, h: 910, src: P("portrait-1") }, r: { w: 563, h: 746, src: P("portrait-2") } },
  { y: 3900, l: { w: 520, h: 654, src: P("editorial-1") }, r: { w: 573, h: 759, src: P("portrait-5") } },
  { y: 7700, l: { w: 587, h: 734, src: P("portrait-3") }, r: { w: 680, h: 907, src: P("redcarpet-1") } },
  { y: 10100, l: { w: 493, h: 643, src: P("editorial-4") }, r: { w: 500, h: 664, src: P("portrait-4") } },
  { y: 12500, l: { w: 513, h: 668, src: P("editorial-3") }, r: { w: 641, h: 802, src: P("beauty-1") } },
];
const STORIES = [
  { y: 3000, title: "who we are", to: "/agency#who-we-are", img: P("salon-1"),
    text: "Social Art Group is a creative management agency representing the artists, educators and creators behind the looks, stages and moments that move beauty forward." },
  { y: 5400, title: "what we do", to: "/agency#services", img: P("editorial-2"),
    text: "Management, strategy, creative direction, education and events, built for modern creators and culturally driven brands." },
  { y: 9200, title: "our artists", to: "/artists", img: P("portrait-2"),
    text: "A roster of stylists, colorists, makeup artists and educators working at the top of their craft." },
  { y: 11600, title: "partnerships", to: "/partnerships", img: P("editorial-4"),
    text: "We align our artists with the brands, platforms and stages that build credibility and lasting growth." },
];
const WIDES = [{ y: 6300, src: P("beauty-2") }, { y: 14600, src: P("redcarpet-2") }];

const px = (n) => `calc(var(--u) * ${n})`;

/* Vertical rhythm: instead of the reference's raw y positions (which leave
   long empty stretches once images fade), blocks are stacked in order with a
   fixed gap. Nothing can overlap, and dead space is capped at GAP. */
const GAP = 170;   // > the 140px diagonal drift, so moving photos never touch
const ORDER = ["p0", "s0", "p1", "s1", "w0", "p2", "s2", "p3", "s3", "p4", "line", "w1"];
const heightOf = (k) => {
  const [t, i] = [k[0], +k.slice(1)];
  if (t === "p") { const p = PAIRS[i]; return Math.max(p.l.h, 400 + p.r.h); }
  if (t === "s") return 557 + 260;   // card + paragraph + read more
  if (t === "w") return 1086;
  return 160;                        // serif line
};
const POS = {};
let cursor = 1450;                    // first block starts just under "start here"
for (const k of ORDER) { POS[k] = cursor; cursor += heightOf(k) + GAP; }
const CANVAS_END = cursor;

export default function HomePage() {
  return (
    <div className="sg-home">
      <HeroVideo />

      {/* Canvas: same height as SAG below the hero (16372 - 900 - footer) */}
      <div className="sg-canvas" style={{ height: px(CANVAS_END - 900) }}>
        {/* SAG "ARTISTS / US | EUROPE": text only, centred at page y 1200,
            it scrolls up over the fixed, shrinking hero video. */}
        <section className="sg-abs sg-doors" style={{ top: px(1235 - 900), left: 0, width: "100%" }}>
          <p className="sg-kicker">start here</p>
          <p className="sg-serif sg-doors__links">
            <Link to="/artists">artists</Link><span aria-hidden="true">|</span><Link to="/partnerships">brands</Link>
          </p>
        </section>

        {PAIRS.map((p, i) => ({ ...p, y: POS[`p${i}`] })).map((p, i) => (
          <React.Fragment key={`p${i}`}>
            <ScrollFocus className="sg-abs sg-img" travel={[-48, 140]} peak={0.8}
              style={{ top: px(p.y - 900), left: px(64), width: px(p.l.w), height: px(p.l.h) }}>
              <img src={p.l.src} alt="" loading="lazy" />
            </ScrollFocus>
            <ScrollFocus className="sg-abs sg-img" travel={[48, 140]} peak={0.8}
              style={{ top: px(p.y + 400 - 900), left: px(1376 - p.r.w), width: px(p.r.w), height: px(p.r.h) }}>
              <img src={p.r.src} alt="" loading="lazy" />
            </ScrollFocus>
          </React.Fragment>
        ))}

        {STORIES.map((s, i) => ({ ...s, y: POS[`s${i}`] })).map((s) => (
          <section key={s.title} className="sg-abs sg-story" style={{ top: px(s.y - 900), left: px(510), width: px(420) }}>
            {/* reference: story card is static (no scale/fade), image held at 60% */}
            <Link to={s.to} className="sg-story__card" style={{ height: px(557) }} tabIndex={-1} aria-hidden="true">
              <img src={s.img} alt="" loading="lazy" />
              <span className="sg-serif sg-story__title">{s.title}</span>
            </Link>
            <h2 className="sag-sr">{s.title}</h2>
            <Reveal className="sg-story__body">
              <p>{s.text}</p>
              <hr />
              <Link to={s.to} className="sg-more">read more</Link>
            </Reveal>
          </section>
        ))}

        {WIDES.map((w, i) => ({ ...w, y: POS[`w${i}`] })).map((w) => (
          <ScrollFocus key={w.y} className="sg-abs sg-img" drift={[0, 40]} peak={0.8}
            style={{ top: px(w.y - 900), left: 0, width: px(1440), height: px(1086) }}>
            <img src={w.src} alt="" loading="lazy" />
          </ScrollFocus>
        ))}

        <p className="sg-abs sg-serif sg-line" style={{ top: px(POS.line - 900), left: 0, width: "100%" }}>
          where art meets strategy
        </p>
      </div>

      {/* SAG content kept from the live site: partner logos + inquiry form */}
      <Partners />
      <Contact />
    </div>
  );
}
