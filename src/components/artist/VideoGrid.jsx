import React, { useState } from "react";

/* 2-col video grid. Poster + title; plays inline on click so nothing
   heavy loads up front. Item: { title, poster, src } (mp4) or
   { title, poster, vimeoId } or { title, poster, url } (link out). */
function VideoTile({ v }) {
  const [play, setPlay] = useState(false);
  if (!v.url && !v.src && !v.vimeoId) {
    return (
      <div className="sag-vtile sag-vtile--still">
        {v.poster && <img src={v.poster} alt={v.title} loading="lazy" />}
        <span className="sag-vtile__title">{v.title}</span>
      </div>
    );
  }
  if (v.url) {
    return (
      <a className="sag-vtile" href={v.url} target="_blank" rel="noreferrer">
        {v.poster && <img src={v.poster} alt="" loading="lazy" />}
        <span className="sag-vtile__title">{v.title} ↗</span>
      </a>
    );
  }
  return (
    <div className="sag-vtile">
      {play ? (
        v.vimeoId ? (
          <iframe
            src={`https://player.vimeo.com/video/${v.vimeoId}?autoplay=1&title=0&byline=0`}
            allow="autoplay; fullscreen; picture-in-picture"
            title={v.title}
          />
        ) : (
          <video src={v.src} controls autoPlay playsInline />
        )
      ) : (
        <button className="sag-vtile__btn" onClick={() => setPlay(true)} aria-label={`Play ${v.title}`}>
          {v.poster && <img src={v.poster} alt="" loading="lazy" />}
          <span className="sag-vtile__title">{v.title}</span>
        </button>
      )}
    </div>
  );
}
export default function VideoGrid({ items }) {
  return <div className="sag-vgrid">{items.map((v, i) => <VideoTile key={i} v={v} />)}</div>;
}
