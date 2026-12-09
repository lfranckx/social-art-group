import React from "react";
import { track } from "../../lib/track";

/* "Top content": 2–3 posts that link out to Instagram/TikTok.
   Avoids downloading reels (open question from the Dec 2 call).
   Item: { platform, url, thumb, caption? } */
export default function SocialCards({ items }) {
  return (
    <div className="sag-social">
      {items.map((s, i) => {
        const live = s.url && s.url !== "#";
        const inner = (
          <>
            <img src={s.thumb} alt={s.caption || `${s.platform} post`} loading="lazy" />
            <span className="sag-social__meta sag-label">{s.platform.toLowerCase()}{live ? " ↗" : ""}</span>
            {s.caption && <span className="sag-social__cap">{s.caption}</span>}
          </>
        );
        /* no real link yet → plain card, nothing clickable */
        return live
          ? <a key={i} className="sag-social__card" href={s.url} target="_blank" rel="noreferrer" onClick={() => track("social_click", { platform: s.platform })}>{inner}</a>
          : <div key={i} className="sag-social__card">{inner}</div>;
      })}
    </div>
  );
}
