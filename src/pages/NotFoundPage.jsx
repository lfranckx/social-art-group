import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";

/* Real "not found" page (instead of silently showing the homepage), with
   noindex so search engines don't treat bad URLs as duplicates of the home page. */
export default function NotFoundPage() {
  useSeo({ title: "Page not found", description: "This page doesn't exist. Explore Social Art Group's artists, agency and partnerships.", path: "/404" });
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <section className="sag-404">
      <p className="sag-label">404</p>
      <h1 className="sag-display">page not found.</h1>
      <p>The page you're looking for has moved or doesn't exist.</p>
      <div className="sag-404__links">
        <Link className="sag-pill" to="/">home</Link>
        <Link className="sag-pill" to="/artists">artists</Link>
        <Link className="sag-pill" to="/contact">contact</Link>
      </div>
    </section>
  );
}
