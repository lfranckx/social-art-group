import React from "react";

/* Neutral image stand-in until SAG sends real content.
   Renders a tonal block at the requested aspect ratio with a small label,
   so layouts, crops and motion can be reviewed without real photos. */
export default function Placeholder({ ratio = "4 / 5", label = "image", tone = 0, className = "" }) {
  return (
    <div
      className={`sag-ph ${className}`}
      style={{ aspectRatio: ratio, "--tone": tone }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <span className="sag-ph__label sag-label">{label}</span>
      <span className="sag-ph__ratio sag-label">{ratio.replace(/\s/g, "")}</span>
    </div>
  );
}
