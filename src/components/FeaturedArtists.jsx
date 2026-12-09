import { artistUrl } from "../lib/routes";
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ARTISTS } from "../data/artists";
import { Reveal } from "./motion/Reveal";
import "../styles/artists.css";

/* Home page: the section pins while vertical scroll drives a
   horizontal strip of artist portraits (A-Frame home gallery feel). */
export default function FeaturedArtists() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const featured = ARTISTS.slice(0, 10);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-68%"]);

  return (
    <section id="talent-roster" ref={ref} className="sag-featured">
      <div className="sag-featured__sticky">
        <div className="sag-featured__head">
          <Reveal as="h2" className="sag-display">artists</Reveal>
          <Link to="/artists" className="sag-btn sag-btn--light">
            view all artists
          </Link>
        </div>
        <Motion.div className="sag-featured__track" style={{ x }}>
          {featured.map((a) => (
            <Link key={a.slug} to={artistUrl(a)} className="sag-featured__card">
              <div className="sag-featured__img">
                <img src={a.headshot} alt={a.name} loading="lazy" />
              </div>
              <span className="sag-featured__name">{a.name}</span>
              <span className="sag-featured__disc">{a.discipline}</span>
            </Link>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
