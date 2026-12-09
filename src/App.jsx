import React, { Suspense } from "react";
import lazyRetry from "./lib/lazyRetry";
import ErrorBoundary from "./components/ErrorBoundary";
import { Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";
import PageTheme from "./components/PageTheme";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import "./styles/home.css";
import "./styles/sag-theme.css";
import "./styles/pages-layout.css";
import "./styles/brand.css";
import HomePage from "./pages/HomePage";
import { getArtist } from "./data/artists";
import { artistUrl } from "./lib/routes";

/* inner pages load on demand so the homepage ships less JavaScript */
const ArtistsPage = lazyRetry(() => import("./pages/ArtistsPage"));
const AgencyPage = lazyRetry(() => import("./pages/AgencyPage"));
const PartnershipsPage = lazyRetry(() => import("./pages/PartnershipsPage"));
const ArtistPage = lazyRetry(() => import("./pages/ArtistPage"));
const ContactPage = lazyRetry(() => import("./pages/ContactPage"));
const NotFoundPage = lazyRetry(() => import("./pages/NotFoundPage"));
const AudiencePage = lazyRetry(() => import("./pages/AudiencePage"));
const ArtistSheetPage = lazyRetry(() => import("./pages/ArtistSheetPage"));
const ThankYouPage = lazyRetry(() => import("./pages/ThankYouPage"));

/* Old /artists/:slug links redirect to /artists/:category/:slug */
function LegacyArtist() {
  const { slug } = useParams();
  const a = getArtist(slug);
  return <Navigate to={a ? artistUrl(a) : "/artists"} replace />;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="app-root">
      <SmoothScroll />
      <PageTheme />
      <Header />
      <main>
        <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
        {/* short fade between pages, on top of the background colour fade */}
        <ErrorBoundary key={pathname}><div className="sag-page-fade">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/brand-partnerships" element={<AudiencePage who="brands" />} />
          <Route path="/for-brands" element={<Navigate to="/brand-partnerships" replace />} />
          <Route path="/artist-management" element={<AudiencePage who="artists" />} />
          <Route path="/for-artists" element={<Navigate to="/artist-management" replace />} />
          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/artists/:category/:slug" element={<ArtistPage />} />
          <Route path="/artists/:category/:slug/sheet" element={<ArtistSheetPage />} />
          <Route path="/artists/:slug" element={<LegacyArtist />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </div></ErrorBoundary>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
