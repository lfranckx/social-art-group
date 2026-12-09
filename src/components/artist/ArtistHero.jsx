import React from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SplitText } from "../motion/Reveal";

/* Reference artist hero: a full-screen, soft-focus portrait pinned behind
   the page with the name centred. As you scroll, the white portfolio slides
   up over it while the name and photo fade out (gone by one screen). */
export default function ArtistHero({ artist }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const imgO = useTransform(scrollY, [0, vh], [1, 0.2]);
  const nameO = useTransform(scrollY, [0, vh * 0.25, vh * 0.6], [1, 0.4, 0]);
  return (
    <header className="sag-ahero" aria-label={artist.name}>
      <div className="sag-ahero__pin">
        <Motion.img className="sag-ahero__img" src={artist.headshot} alt={`${artist.name}, portrait`} style={reduce ? undefined : { opacity: imgO }} />
        <div className="sag-ahero__shade" />
        <Motion.div className="sag-ahero__text" style={reduce ? undefined : { opacity: nameO }}>
          <SplitText as="h1" text={artist.name} className="sag-display sag-ahero__name" />
          {artist.reach && (
            <p className="sag-ahero__reach">
              {Object.entries(artist.reach).map(([k, v]) => `${v} ${k}`).join("  ·  ")}
            </p>
          )}
        </Motion.div>
      </div>
    </header>
  );
}
