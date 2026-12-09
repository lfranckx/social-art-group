import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { track } from "../lib/track";
import MenuOverlay from "./MenuOverlay";
import { getArtist } from "../data/artists";
import { catSlug } from "../lib/routes";
import logoWhite from "../assets/Logo_White-Square.webp";
import logoBlack from "../assets/Logo_Black-Square.webp";
import "../styles/chrome.css";

const IG = "https://instagram.com";

function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Breadcrumb from the route: artists / discipline / name */
function crumbsFor(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return [];
  if (parts[0] === "artists") {
    const c = [{ label: "artists", to: "/artists" }];
    const a = getArtist(parts[2] || parts[1]); // /artists/:category/:slug
    if (a) {
      c.push({ label: a.discipline.toLowerCase(), to: `/artists#${catSlug(a.discipline)}` });
      c.push({ label: a.name });
    }
    return c;
  }
  const known = { agency: "agency", partnerships: "partnerships", contact: "contact", "brand-partnerships": "brand partnerships", "artist-management": "artist management", "thank-you": "thank you" };
  return [{ label: parts.length === 1 && known[parts[0]] ? known[parts[0]] : "404" }];
}

/* Two variants, like:
   home  — hamburger left, Instagram right, no logo (the hero carries it)
   inner — logo mark + hamburger + breadcrumb left, instagram / enquire right */
export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [enq, setEnq] = useState(false);
  const home = pathname === "/";
  const seg = pathname.split("/");
  const artist = !pathname.endsWith("/sheet") && pathname.startsWith("/artists/") && getArtist(seg[3] || seg[2]);
  // Artist pages open on a dark full-screen hero: keep the header white
  // until the hero has scrolled past, then switch to the light-page colours.
  const [onHero, setOnHero] = useState(false);
  useEffect(() => {
    if (!artist) { setOnHero(false); return; }
    const check = () => setOnHero(window.scrollY < window.innerHeight - 80);
    const raf = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", check); };
  }, [artist]);
  const light = (pathname.startsWith("/artists") && !(artist && onHero)) || pathname.startsWith("/agency") || pathname.startsWith("/partnerships");

  // once you scroll on a light page the bar gets a soft backdrop, so its
  // links never sit on top of page content
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    const raf = requestAnimationFrame(on);
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);
  const backdrop = scrolled && !home ? (light ? (pathname.startsWith("/agency") ? "sag-hdr--bd-sand" : "sag-hdr--bd-white") : (artist ? "" : "sag-hdr--bd-black")) : "";

  // close menus on route change (state-during-render pattern, no effect)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false); setEnq(false); }

  const crumbs = crumbsFor(pathname);

  return (
    <>
      <header className={`sag-hdr ${home ? "sag-hdr--home" : "sag-hdr--inner"} ${artist && onHero ? "sag-hdr--onhero" : ""} ${backdrop}`}>
        <div className="sag-hdr__left">
          {!home && (
            <Link to="/" className="sag-hdr__mark" aria-label="Social Art Group home">
              <img src={light ? logoBlack : logoWhite} alt="" />
            </Link>
          )}
          <button
            className={`sag-burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
          {!home && crumbs.length > 0 && (
            <nav className="sag-bc sag-label" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={i}>
                  {i > 0 && <span className="sag-bc__sep">/</span>}
                  {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
          )}
        </div>

        <div className="sag-hdr__right sag-label">
          {artist ? (
            <>
              {[["instagram", artist.instagram], ["tiktok", artist.tiktok], ["facebook", artist.facebook]].filter(([, u]) => u).map(([l, u]) => (
                <React.Fragment key={l}><a href={u} target="_blank" rel="noreferrer">{l}</a><span className="sag-bc__sep">/</span></React.Fragment>
              ))}
              <div className="sag-enq" onMouseEnter={() => setEnq(true)} onMouseLeave={() => setEnq(false)}>
                <button className="sag-enq__btn" aria-expanded={enq} onClick={() => setEnq((v) => !v)}>enquire</button>
                {enq && (
                  <div className="sag-enq__menu">
                    <Link to={`/contact?artist=${artist.slug}&type=booking`} onClick={() => track("enquire_click", { artist: artist.slug, type: "booking" })}>bookings</Link>
                    <Link to={`/contact?artist=${artist.slug}&type=partnership`} onClick={() => track("enquire_click", { artist: artist.slug, type: "partnership" })}>partnerships</Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <a href={IG} target="_blank" rel="noreferrer" aria-label="Instagram" className="sag-hdr__ig"><IgIcon /></a>
          )}
        </div>
      </header>

      <AnimatePresence>{open && <MenuOverlay onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
