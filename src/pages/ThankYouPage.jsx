import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSeo, useNoindex } from "../lib/seo";
import { track } from "../lib/track";

/* Shown after a successful enquiry. Own URL so GA4, Google Ads and Meta can
   count it as a conversion (page_view on /thank-you or the inquiry_complete event). */
export default function ThankYouPage() {
  const { state } = useLocation();
  useSeo({ title: "Thank you", description: "Thanks for reaching out to Social Art Group.", path: "/thank-you" });
  useNoindex();
  useEffect(() => { track("inquiry_complete", { form: "inquiry", category: state?.category || "", artist: state?.artist || "" }); }, [state]);
  return (
    <section className="sag-thanks">
      <p className="sag-label">enquiry received</p>
      <h1 className="sag-display">thank you.</h1>
      <p>{state?.artist ? `Your enquiry about ${state.artist} is with our team.` : "Your enquiry is with our team."} We read every message and reply within two business days if it's a fit.</p>
      <p className="sag-thanks__next">While you wait:</p>
      <div className="sag-404__links">
        <Link className="sag-pill" to="/artists">browse the roster</Link>
        <Link className="sag-pill" to="/agency">how we work</Link>
        <a className="sag-pill" href="https://instagram.com" target="_blank" rel="noreferrer">instagram</a>
      </div>
    </section>
  );
}
