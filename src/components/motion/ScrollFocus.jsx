import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* The A-Frame "surface and sink" effect, measured from their site:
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
  peak = 0.85,          // A-Frame peaks at 0.8; slightly brighter suits the warm duotone
  minScale = 0.85,
  drift = [0, 60],      // [x, y] px offset at the entry/exit edges
  as = "div",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, peak, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [minScale, 1, minScale]);
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [drift[0], 0, -drift[0]]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [drift[1], 0, -drift[1]]);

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
