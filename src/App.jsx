import React from "react";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";
import PageTheme from "./components/PageTheme";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import Partners from "./components/Partners";
import Collage from "./components/Collage";
import { ARTISTS } from "./data/artists";

const COLLAGE = ARTISTS.slice(10, 18).map((a) => ({ src: a.headshot, alt: a.name }));
import ArtistsPage from "./pages/ArtistsPage";
import AgencyPage from "./pages/AgencyPage";
import PartnershipsPage from "./pages/PartnershipsPage";
import HomeDoors from "./components/home/HomeDoors";
import StoryBlock from "./components/home/StoryBlock";
import "./styles/home.css";
import ArtistPage from "./pages/ArtistPage";
import { getArtist } from "./data/artists";
import { artistUrl } from "./lib/routes";

/* Old /artists/:slug links redirect to /artists/:category/:slug */
function LegacyArtist() {
  const { slug } = useParams();
  const a = getArtist(slug);
  return <Navigate to={a ? artistUrl(a) : "/artists"} replace />;
}

/* Home follows A-Frame's flow: reel → doors → collage → story blocks
   threaded through more collage → closing line → partners → contact. */
const COLLAGE_B = ARTISTS.slice(4, 8).map((a) => ({ src: a.headshot, alt: a.name }));
const COLLAGE_C = ARTISTS.slice(18, 22).map((a) => ({ src: a.headshot, alt: a.name }));

function Home() {
  return (
    <>
      <Hero />
      <HomeDoors />
      <Collage items={COLLAGE} />
      <StoryBlock
        title="who we are."
        text="We’re not redefining the agency model — we’re replacing it. We don’t just represent talent; we elevate it."
        to="/agency#who-we-are"
        tone={1}
      />
      <Collage items={COLLAGE_B} />
      <StoryBlock
        align="right"
        title="what we do."
        text="Management, strategy, creative direction, education and events — built for modern creators and culturally driven brands."
        to="/agency#services"
        tone={3}
      />
      <Collage items={COLLAGE_C} />
      <StoryBlock
        title="partnerships."
        text="We align artists with brands, platforms and opportunities that strengthen credibility and drive sustainable growth."
        to="/partnerships"
        tone={2}
      />
      <p className="sag-closing sag-display">where art meets strategy.</p>
      <Partners />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <SmoothScroll />
      <PageTheme />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/artists/:category/:slug" element={<ArtistPage />} />
          <Route path="/artists/:slug" element={<LegacyArtist />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
