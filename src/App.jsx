import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";
import PageTheme from "./components/PageTheme";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import "./styles/home.css";
import "./styles/sag-theme.css";
import "./styles/pages-layout.css";
import HomePage from "./pages/HomePage";
import { getArtist } from "./data/artists";
import { artistUrl } from "./lib/routes";

/* inner pages load on demand so the homepage ships less JavaScript */
const ArtistsPage = lazy(() => import("./pages/ArtistsPage"));
const AgencyPage = lazy(() => import("./pages/AgencyPage"));
const PartnershipsPage = lazy(() => import("./pages/PartnershipsPage"));
const ArtistPage = lazy(() => import("./pages/ArtistPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

/* Old /artists/:slug links redirect to /artists/:category/:slug */
function LegacyArtist() {
  const { slug } = useParams();
  const a = getArtist(slug);
  return <Navigate to={a ? artistUrl(a) : "/artists"} replace />;
}

export default function App() {
  return (
    <div className="app-root">
      <SmoothScroll />
      <PageTheme />
      <Header />
      <main>
        <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/artists/:category/:slug" element={<ArtistPage />} />
          <Route path="/artists/:slug" element={<LegacyArtist />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
