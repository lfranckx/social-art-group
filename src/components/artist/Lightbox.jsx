import React, { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { getLenis } from "../../lib/lenis";
import { isVideo, isEmbed } from "./media";

/* Full-screen viewer: arrows / Esc / swipe. SAG has none. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index !== undefined;
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); getLenis()?.start(); };
  }, [open, index, items.length, onClose, onIndex]);

  const it = open ? items[index] : null;
  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="sag-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {isEmbed(it) ? (
            <Motion.iframe key={index} className="sag-lightbox__embed" src={it.embed} title={it.alt || "video"}
              allow="autoplay; fullscreen; picture-in-picture" allowFullScreen
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={(e) => e.stopPropagation()} />
          ) : isVideo(it) ? (
            <Motion.video key={index} className="sag-lightbox__video" src={it.src} poster={it.poster} controls autoPlay playsInline
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={(e) => e.stopPropagation()} />
          ) : (
          <Motion.img
            key={index}
            src={it.src}
            alt={it.alt}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, i) => {
              if (i.offset.x < -80) onIndex((index + 1) % items.length);
              if (i.offset.x > 80) onIndex((index - 1 + items.length) % items.length);
            }}
            onClick={(e) => e.stopPropagation()}
          />
          )}
          {it.caption && <p className="sag-lightbox__cap sag-label">{it.caption}</p>}
          <p className="sag-lightbox__count sag-label">{index + 1} / {items.length}</p>
          <button className="sag-lightbox__close sag-label" onClick={onClose}>close</button>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
