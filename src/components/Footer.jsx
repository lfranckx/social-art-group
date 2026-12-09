import React from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import logoWhite from "../assets/Logo_White-Square.webp";
import logoBlack from "../assets/Logo_Black-Square.webp";

/* Reference footer: logo · contact column (email / phone / instagram) ·
   address column. Contact details from socialartgroup.com — confirm before launch. */
export default function Footer() {
  const { pathname } = useLocation();
  const light = pathname.startsWith("/artists") || pathname.startsWith("/partnerships") || pathname.startsWith("/agency");
  return (
    <footer className="sag-footer">
      <Link to="/" className="sag-footer__mark" aria-label="Social Art Group home">
        <img src={light ? logoBlack : logoWhite} alt="" />
      </Link>
      <div className="sag-footer__col">
        <h2 className="sag-footer__h">general</h2>
        <a href="mailto:marlene@socialartgroup.com">marlene@socialartgroup.com</a>
        <h2 className="sag-footer__h">phone</h2>
        <a href="tel:+19175137555">+1 917 513 7555</a>
        <h2 className="sag-footer__h">instagram</h2>
        <a href="https://instagram.com/socialartgroup" target="_blank" rel="noreferrer">socialartgroup</a>
      </div>
      <div className="sag-footer__col">
        <h2 className="sag-footer__h">studio</h2>
        <p>1070 Norumbega Dr.<br />Monrovia, CA 91016</p>
      </div>
      <p className="sag-footer__legal sag-label">© {new Date().getFullYear()} social art group · where art meets strategy</p>
    </footer>
  );
}
