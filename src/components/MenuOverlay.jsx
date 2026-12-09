import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { getLenis } from "../lib/lenis";
import logoBlack from "../assets/Logo_Black-Square.png";

const LINKS = [
  { to: "/artists", label: "artists" },
  { to: "/agency", label: "agency" },
  { to: "/partnerships", label: "partnerships" },
  { to: "/#contact", label: "contact" },
];
const IMG = "/placeholders/editorial-2.jpg"; // TEMP placeholder

/* Full-screen light panel: link list with dashes on the left,
   image + logo in the middle (A-Frame menu pattern). */
export default function MenuOverlay({ onClose }) {
  const panel = useRef(null);

  useEffect(() => {
    const l = getLenis();
    l?.stop();
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector("a");
    first?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        // keep focus inside the menu
        const f = panel.current.querySelectorAll("a,button");
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      l?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <Motion.div
      ref={panel}
      className="sag-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.455, 0.03, 0.515, 0.955] }}
    >
      <nav className="sag-menu__links sag-label">
        {LINKS.map((l, i) => (
          <Motion.div
            key={l.to}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}
          >
            <Link to={l.to} onClick={onClose}>
              {l.label}<span className="sag-dash" aria-hidden="true" />
            </Link>
          </Motion.div>
        ))}
      </nav>
      <Motion.div
        className="sag-menu__visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="sag-duotone sag-menu__img"><img src={IMG} alt="" /></div>
        <img src={logoBlack} alt="Social Art Group" className="sag-menu__logo" />
        <p className="sag-menu__tag sag-label">where art meets strategy</p>
      </Motion.div>
    </Motion.div>
  );
}
