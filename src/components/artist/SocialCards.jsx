import React from "react";

/* "Top content": 2–3 posts that link out to Instagram/TikTok.
   Avoids downloading reels (open question from the Dec 2 call).
   Item: { platform, url, thumb, caption? } */
export default function SocialCards({ items }) {
  return (
    <div className="sag-social">
      {items.map((s, i) => (
        <a key={i} className="sag-social__card" href={s.url} target="_blank" rel="noreferrer">
          <img src={s.thumb} alt={s.caption || `${s.platform} post`} loading="lazy" />
          <span className="sag-social__meta sag-label">{s.platform.toLowerCase()} ↗</span>
          {s.caption && <span className="sag-social__cap">{s.caption}</span>}
        </a>
      ))}
    </div>
  );
}
