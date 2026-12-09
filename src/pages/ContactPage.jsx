import React from "react";
import Contact from "../components/Contact";
import { useSeo } from "../lib/seo";

/* Inquiry form moved off the homepage (SAG home has no form). */
export default function ContactPage() {
  useSeo({ title: "Contact", description: "Talk to Social Art Group about representation, brand partnerships, education or events.", path: "/contact" });
  return <div className="sg-contact-page"><Contact asPage /></div>;
}
