import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { SplitText } from "../motion/Reveal";

/* Full-screen portrait with the name centred. Image eases down + scales
   slightly as you scroll away (subtle, SAG keeps it static). */
export default function ArtistHero({ artist }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  return (
    <header ref={ref} className="sag-ahero">
      <Motion.img className="sag-ahero__img" src={artist.headshot} alt={artist.name} style={{ scale, y }} />
      <div className="sag-ahero__shade" />
      <div className="sag-ahero__text">
        <SplitText text={artist.name} className="sag-display sag-ahero__name" />
        <p className="sag-label sag-ahero__meta">{artist.discipline.toLowerCase()}{artist.handle ? ` · ${artist.handle}` : ""}</p>
      </div>
    </header>
  );
}
