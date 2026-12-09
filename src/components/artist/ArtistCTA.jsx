import React from "react";
import { Link } from "react-router-dom";

/* Bottom CTA. Sends people to the existing inquiry form with the artist
   pre-filled via query string (read it in InquiryForm: ?artist=slug). */
export default function ArtistCTA({ artist }) {
  return (
    <section className="sag-acta">
      <p className="sag-label">work with</p>
      <h2 className="sag-display sag-acta__name">{artist.name}.</h2>
      <div className="sag-acta__btns">
        <Link className="sag-pill" to={`/contact?artist=${artist.slug}&type=booking`}>book {artist.name.split(" ")[0]}</Link>
        <Link className="sag-pill sag-pill--ghost" to={`/contact?artist=${artist.slug}&type=partnership`}>brand partnership</Link>
      </div>
    </section>
  );
}
