import React, { useEffect, useState } from "react";
import { getLenis } from "../lib/lenis";

/* Floating "top" button, as on the reference. Appears after one screen of
   scrolling; uses Lenis so the trip back up is smooth. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const up = () => {
    const l = getLenis();
    l ? l.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <button type="button" className={`sag-top ${show ? "is-on" : ""}`} onClick={up} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
    </button>
  );
}
