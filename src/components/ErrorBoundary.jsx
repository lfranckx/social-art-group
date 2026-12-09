import React from "react";

/* If a page throws while rendering, show a way back instead of a blank
   white screen, and log the error so it shows in the browser console. */
export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error("[SAG] page error:", error, info?.componentStack); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: "70vh", display: "grid", placeContent: "center", textAlign: "center", padding: "140px 24px", gap: 16 }}>
        <p className="sag-display" style={{ fontSize: 40, margin: 0 }}>something went wrong.</p>
        <p style={{ opacity: 0.7, margin: 0 }}>This page didn't load properly.</p>
        <button className="sag-pill" style={{ justifySelf: "center", padding: "12px 28px", background: "#e9dccb", color: "#111", border: 0, cursor: "pointer" }} onClick={() => window.location.reload()}>reload page</button>
      </div>
    );
  }
}
