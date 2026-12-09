import React, { useState } from "react";
import { Link } from "react-router-dom";
import { track } from "../../lib/track";

/* Share + one-sheet links under the artist facts card.
   Native share sheet on phones, copy link everywhere, plus email / WhatsApp. */
export default function ShareBar({ artist, url, name }) {
  const [copied, setCopied] = useState(false);
  const text = `${name}, represented by Social Art Group`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); }
    catch { const t = document.createElement("textarea"); t.value = url; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
    track("share", { method: "copy_link", content_type: "artist", item_id: artist.slug });
  };
  const native = async () => {
    try { await navigator.share({ title: text, url }); track("share", { method: "native", content_type: "artist", item_id: artist.slug }); } catch { /* cancelled */ }
  };
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  return (
    <div className="sag-share" aria-label="Share this artist">
      <p className="sag-share__h">share</p>
      <div className="sag-share__row">
        {canShare && <button type="button" onClick={native}>share</button>}
        <button type="button" onClick={copy} aria-live="polite">{copied ? "link copied" : "copy link"}</button>
        <a href={`mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`} onClick={() => track("share", { method: "email", content_type: "artist", item_id: artist.slug })}>email</a>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${text}: ${url}`)}`} target="_blank" rel="noreferrer" onClick={() => track("share", { method: "whatsapp", content_type: "artist", item_id: artist.slug })}>whatsapp</a>
      </div>
      <Link className="sag-share__sheet" to={`${url.replace(/^https?:\/\/[^/]+/, "")}/sheet`} onClick={() => track("one_sheet_open", { artist: artist.slug })}>download one-sheet (pdf) →</Link>
    </div>
  );
}
