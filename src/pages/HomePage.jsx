import React, { lazy, Suspense, useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import HeroVideo from "../components/hero/HeroVideo";
import ScrollFocus from "../components/motion/ScrollFocus";
import { Reveal } from "../components/motion/Reveal";
import "../styles/home-layout.css";
import { useSeo } from "../lib/seo";

const ORG_LD = { "@context": "https://schema.org", "@type": "Organization", name: "Social Art Group", url: "https://socialartgroup.com",
  description: "Creative management agency representing artists, educators and creators in beauty.", sameAs: ["https://www.instagram.com/socialartgroup/"],
  email: "marlene@socialartgroup.com", address: { "@type": "PostalAddress", streetAddress: "1070 Norumbega Dr.", addressLocality: "Monrovia", addressRegion: "CA", postalCode: "91016", addressCountry: "US" } };

// below-the-fold blocks load after the hero is on screen
const Contact = lazy(() => import("../components/Contact"));
const Partners = lazy(() => import("../components/Partners"));

const P = (f) => `/placeholders/${f}.webp`;

/* Every size and vertical position below is SAG homepage measured at
   1440px with transforms off (Dec 9). Units are "SAG px" and scale with
   the viewport via --u in home-layout.css. Only change: their pairs overlap
   (left image starts at x=216), ours sit at x=64 / right edge 1376 so the
   same widths never touch (min gap 45px). */
/* Pair photos scaled to 72% and pulled in from the edges so there is a
   wide horizontal gap between them (~290-480 SAG px), like the reference. */
const PAIR_SCALE = 0.72, PAIR_L = 120, PAIR_R = 1320;
const sc = (o) => ({ ...o, w: Math.round(o.w * PAIR_SCALE), h: Math.round(o.h * PAIR_SCALE) });
const PAIRS = [
  { y: 1500, l: { w: 686, h: 910, src: P("portrait-1") }, r: { w: 563, h: 746, src: P("portrait-2") } },
  { y: 3900, l: { w: 520, h: 654, src: P("editorial-1") }, r: { w: 573, h: 759, src: P("portrait-5") } },
  { y: 7700, l: { w: 587, h: 734, src: P("portrait-3") }, r: { w: 680, h: 907, src: P("redcarpet-1") } },
  { y: 10100, l: { w: 493, h: 643, src: P("editorial-4") }, r: { w: 500, h: 664, src: P("portrait-4") } },
  { y: 12500, l: { w: 513, h: 668, src: P("editorial-3") }, r: { w: 641, h: 802, src: P("beauty-1") } },
].map((p) => ({ ...p, l: sc(p.l), r: sc(p.r) }));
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
const GAP = 130;   // tight rhythm; drift below is kept under this so photos never touch
const ORDER = ["p0", "s0", "p1", "s1", "w0", "p2", "s2", "p3", "s3", "p4", "line", "w1"];
const heightOf = (k) => {
  const [t, i] = [k[0], +k.slice(1)];
  if (t === "p") { const p = PAIRS[i]; return Math.max(p.l.h, 400 + p.r.h); }
  if (t === "s") return 557 + 340;   // card + paragraph + rule + READ MORE (measured ~875 with fallback font)
  if (t === "w") return 1086;
  return 70;                         // serif line (one line of 50px type)
};
const POS = {};
let cursor = 1640;                    // ~300px below "start here / artists | brands"
/* gap after each block, by what comes next: a bit more air after stories and
   wide images, the line sits close to the wide photo it introduces */
const gapAfter = (k, next) => {
  if (next === "line") return 200;
  if (k === "line") return 120;         // margin between the tagline and its photo
  if (k[0] === "s") return GAP + 180;   // after a story's READ MORE (~330 visible)
  if (k[0] === "w") return GAP + 170;   // after a wide photo
  return GAP + 170;                     // after a photo pair (~300)
};
ORDER.forEach((k, idx) => { POS[k] = cursor; cursor += heightOf(k) + (idx < ORDER.length - 1 ? gapAfter(k, ORDER[idx + 1]) : GAP); });
const CANVAS_END = cursor;

/* Story block, as measured on the reference: the photo sits at 60% and
   brightens to 80% as it crosses the middle of the screen; the title,
   paragraph and READ MORE fade in as the block rises and fade out as it
   leaves (tied to scroll, so it rewinds). */
function Story({ s, order }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgO = useTransform(scrollYProgress, [0, 0.35, 0.5, 0.65, 1], [0.6, 0.6, 0.8, 0.6, 0.6]);
  const txtO = useTransform(scrollYProgress, [0.1, 0.3, 0.75, 0.92], [0, 1, 1, 0]);
  return (
    <section ref={ref} className="sg-abs sg-story" style={{ top: px(s.y - 900), left: px(510), width: px(420), order }}>
      <Link to={s.to} className="sg-story__card" style={{ height: px(557) }} tabIndex={-1} aria-hidden="true">
        <Motion.img src={s.img} alt="" loading="eager" decoding="async" style={reduce ? undefined : { opacity: imgO }} />
        <Motion.span className="sg-serif sg-story__title" style={reduce ? undefined : { opacity: txtO }}>{s.title}.</Motion.span>
      </Link>
      <h2 className="sag-sr">{s.title}</h2>
      <Motion.div className="sg-story__body" style={reduce ? undefined : { opacity: txtO }}>
        <p>{s.text}</p>
        <hr />
        <Link to={s.to} className="sg-more">read more</Link>
      </Motion.div>
    </section>
  );
}

export default function HomePage() {
  useSeo({ description: "Social Art Group is a creative management agency for artists, educators and creators in beauty. Where art meets strategy.", path: "/", jsonLd: ORG_LD });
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
            <Link to="/artist-management">artists</Link><span aria-hidden="true">|</span><Link to="/brand-partnerships">brands</Link>
          </p>
        </section>

        {PAIRS.map((p, i) => ({ ...p, y: POS[`p${i}`] })).map((p, i) => (
          <React.Fragment key={`p${i}`}>
            <ScrollFocus className="sg-abs sg-img" travel={[-40, 60]} peak={0.8}
              style={{ order: ORDER.indexOf(`p${i}`), top: px(p.y - 900), left: px(PAIR_L), width: px(p.l.w), height: px(p.l.h) }}>
              <img src={p.l.src} alt="" loading="eager" decoding="async" />
            </ScrollFocus>
            <ScrollFocus className="sg-abs sg-img" travel={[40, 60]} peak={0.8}
              style={{ order: ORDER.indexOf(`p${i}`), top: px(p.y + 400 - 900), left: px(PAIR_R - p.r.w), width: px(p.r.w), height: px(p.r.h) }}>
              <img src={p.r.src} alt="" loading="eager" decoding="async" />
            </ScrollFocus>
          </React.Fragment>
        ))}

        {STORIES.map((s, i) => <Story key={s.title} s={{ ...s, y: POS[`s${i}`] }} order={ORDER.indexOf(`s${i}`)} />)}

        {WIDES.map((w, i) => ({ ...w, y: POS[`w${i}`] })).map((w, i) => (
          <ScrollFocus key={w.y} className="sg-abs sg-img sg-wide" travel={[0, 0]} peak={0.8} floor={i === 1 ? 0.8 : 0.3} minScale={i === 1 ? 1 : 0.85}
            style={{ order: ORDER.indexOf(`w${i}`), top: px(w.y - 900), left: 0, width: px(1440), height: px(1086) }}>
            <img src={w.src} alt="" loading="eager" decoding="async" />
          </ScrollFocus>
        ))}

        <p className="sg-abs sg-serif sg-line" style={{ order: ORDER.indexOf("line"), top: px(POS.line - 900), left: 0, width: "100%" }}>
          where art meets strategy.
        </p>
      </div>

      {/* SAG content kept from the live site: partner logos + inquiry form */}
      <Suspense fallback={null}>
        <Partners />
        <Contact />
      </Suspense>
    </div>
  );
}
