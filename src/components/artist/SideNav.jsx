import React from "react";

/* Sticky scroll-spy nav. Active item gets the long dash. */
export default function SideNav({ sections, current, onGo }) {
  return (
    <nav className="sag-sidenav" aria-label="Portfolio sections">
      {sections.map((s) => (
        <button
          key={s.key}
          className={`sag-sidenav__item sag-label ${current === s.key ? "is-active" : ""}`}
          onClick={() => onGo(s.key)}
          aria-current={current === s.key ? "true" : undefined}
        >
          {s.label.toLowerCase()}
          <span className="sag-sidenav__dash" />
        </button>
      ))}
    </nav>
  );
}
