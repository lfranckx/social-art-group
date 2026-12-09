import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* The SAG "surface and sink" effect, measured from their site:
   as an element crosses the viewport, scroll progress 0 → 0.5 → 1 maps to
     opacity 0 → peak → 0
     scale   0.85 → 1 → 0.85
     x / y   drift → 0 → -drift
   It is tied to scroll position, so it rewinds when you scroll back up.
   Reduced-motion users get a static, fully visible element. */
export default function ScrollFocus({
  children,
  className,
  style,
  peak = 0.85,          // SAG peaks at 0.8; slightly brighter suits the warm duotone
  minScale = 0.85,
  drift = [0, 60],      // [x, y] px offset at the entry/exit edges
  as = "div",
  floor = 0,            // lowest opacity at the edges (wide photos never go fully black)
  travel,               // [x, y]: reference-style linear drift — moves steadily from
                        // -travel to +travel across the whole pass (diagonal parallax)
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // travel mode = measured reference curve: grows to full size quickly on entry,
  // holds at peak opacity through the middle, shrinks/fades on exit,
  // while drifting diagonally at a constant rate the whole time
  // phones stack everything in one column, so the sideways/vertical drift is
  // switched off there (it would push photos into each other)
  const narrow = typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches;
  const u = typeof window !== "undefined" ? Math.min(window.innerWidth, 1440) / 1440 : 1; // same scale as --u
  const t = travel && (narrow ? [0, 0] : [travel[0] * u, travel[1] * u]);
  const opacity = useTransform(scrollYProgress, t ? [0, 0.3, 0.75, 1] : [0, 0.5, 1], t ? [floor, peak, peak, floor] : [floor, peak, floor]);
  const scale = useTransform(scrollYProgress, t ? [0, 0.2, 0.8, 1] : [0, 0.5, 1], t ? [minScale, 1, 1, minScale] : [minScale, 1, minScale]);
  const x = useTransform(scrollYProgress, [0, 0.5, 1], t ? [-t[0], 0, t[0]] : [drift[0], 0, -drift[0]]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], t ? [-t[1], 0, t[1]] : [drift[1], 0, -drift[1]]);

  const Tag = motion[as];
  if (reduce) {
    const Static = as;
    return <Static ref={ref} className={className} style={style}>{children}</Static>;
  }
  return (
    <Tag ref={ref} className={className} style={{ ...style, opacity, scale, x, y, willChange: "transform, opacity" }}>
      {children}
    </Tag>
  );
}
