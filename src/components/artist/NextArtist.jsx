import React from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { artistUrl } from "../../lib/routes";

/* Full-bleed teaser for the next artist so the page never dead-ends. */
export default function NextArtist({ artist }) {
  return (
    <Link to={artistUrl(artist)} className="sag-nexta">
      <Motion.img
        src={artist.headshot}
        alt={`${artist.name}, next artist`}
        className="sag-nexta__img sag-duotone-img"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <span className="sag-nexta__label sag-label">next artist · {artist.discipline.toLowerCase()}</span>
      <span className="sag-display sag-nexta__name">{artist.name}</span>
    </Link>
  );
}
