import React from "react";
import { Link } from "react-router-dom";
import ScrollFocus from "../motion/ScrollFocus";
import { STOCK } from "../../data/placeholders";

/* A-Frame's "ARTISTS  US | EUROPE" block, reworked for SAG's two
   audiences (open question from the Dec 2 call): artists and brands. */
export default function HomeDoors() {
  return (
    <section className="sag-doors" aria-label="Start here">
      <ScrollFocus className="sag-doors__frame" drift={[0, 60]} peak={1}>
        <div className="sag-duotone sag-doors__media">
          <img src={STOCK.doors} alt="" loading="lazy" style={{ aspectRatio: "16 / 10" }} />
        </div>
        <div className="sag-doors__text">
          <p className="sag-label">start here</p>
          <p className="sag-doors__links sag-display">
            <Link to="/artists">artists</Link>
            <span aria-hidden="true">|</span>
            <Link to="/partnerships">brands</Link>
          </p>
        </div>
      </ScrollFocus>
    </section>
  );
}
