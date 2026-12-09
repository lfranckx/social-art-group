import React from "react";
/* Hero reel is optional: if SAG_Site_Video.mp4 isn't in src/assets (e.g. a
   sparse checkout without people media), a neutral placeholder shows instead. */
const reel = import.meta.glob("../assets/SAG_Site_Video.mp4", { eager: true, query: "?url", import: "default" });
const heroVideo = Object.values(reel)[0];
import logo from "../assets/Logo_Black-Square.webp";

export default function Hero() {
  return (
    <section id="hero" className="hero-wrapper">
      <div className="hero-card" role="region" aria-roledescription="video hero">
        {/* video element: poster provides fallback visual if video fails */}
        {heroVideo ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={logo} /* small visible fallback */
        >
          {/* use both webm & mp4 if you have them */}
          <source src={heroVideo} type="video/mp4" />
          {/* <source src={heroVideoWebm} type="video/webm" /> */}
          Sorry, your browser doesn't support embedded videos.
        </video>
        ) : (
          <div className="hero-video hero-video--placeholder" aria-hidden="true" />
        )}

        <div className="hero-overlay">
          {/* SAG style: thin serif wordmark + small spaced line, nothing else */}
          <h1 className="sag-hero-mark">social art group</h1>
          <p className="sag-hero-sub sag-label">where art meets strategy</p>
        </div>
      </div>
    </section>
  );
}
