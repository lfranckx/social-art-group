import React from "react";
import logoWhite from "../../assets/Logo_White-Square-lg.webp";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const reel = import.meta.glob("../../assets/SAG_Site_Video.mp4", { eager: true, query: "?url", import: "default" });
const heroVideo = Object.values(reel)[0];

/* SAG hero, measured at 1440x900:
   - video is position:fixed full-screen behind the page
   - opacity .7 until 300px scroll, then -> 0 at 900px
   - scale 1 until 360px scroll, then -> .6 at 900px (centred)
   The page scrolls over it; the "start here / artists | brands" line in
   HomePage passes over the shrinking video, so the video becomes its frame. */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 270, 450, 900], [0.7, 0.7, 0.467, 0]);
  const scale = useTransform(scrollY, [0, 360, 900], [1, 1, 0.6]);
  // wordmark stays pinned in the middle of the screen (fixed, like the video)
  // and fades out as the page scrolls over it
  const markOpacity = useTransform(scrollY, [0, 120, 450], [1, 1, 0]);
  const markVis = useTransform(scrollY, (y) => (y > 460 ? "hidden" : "visible"));

  return (
    <>
      <Motion.div className="sg-hero-video" style={reduce ? { opacity: 0.7 } : { opacity, scale }} aria-hidden="true">
        {heroVideo ? (
          <video autoPlay muted loop playsInline preload="metadata" poster="/hero-poster.jpg">
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : (
          <div className="hero-video--placeholder" style={{ width: "100%", height: "100%" }} />
        )}
      </Motion.div>
      <section className="sg-hero" aria-label="Social Art Group">
        <Motion.div className="sg-hero__mark" style={reduce ? undefined : { opacity: markOpacity, visibility: markVis }}>
          <h1 className="sag-hero-mark"><img src={logoWhite} alt="social art group" className="sag-hero-logo" /></h1>
          <p className="sag-hero-sub sag-label">where art meets strategy</p>
        </Motion.div>
      </section>
    </>
  );
}
