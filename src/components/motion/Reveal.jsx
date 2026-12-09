import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1];

/* Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, className, as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/* Image unveils with a clip-path wipe, then settles from a slight zoom. */
export function ImageReveal({ src, alt, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`sag-imgreveal ${className}`}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={reduce ? false : { scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE, delay }}
      />
    </motion.div>
  );
}

/* Moves children vertically at a different speed than the page. */
export function Parallax({ children, speed = 80, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed, -speed]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* Splits a heading into words that slide up one after another. */
export function SplitText({ text, className, as = "h1" }) {
  const reduce = useReducedMotion();
  // The heading watches the viewport, not each word: words start clipped
  // inside their mask, so they never "intersect" on their own.
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true }}
    >
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="sag-split-mask" aria-hidden="true">
            <motion.span
              className="sag-split-word"
              variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}
