import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/main.css";
import "./styles/tokens.css";

/* Vite fires this when a lazily loaded file fails (usually a tab left open
   across a new deploy). Reload once to pick up the new build. */
window.addEventListener("vite:preloadError", (e) => {
  if (!sessionStorage.getItem("sag-preload-reload")) {
    sessionStorage.setItem("sag-preload-reload", "1");
    e.preventDefault();
    window.location.reload();
  }
});
window.addEventListener("load", () => setTimeout(() => sessionStorage.removeItem("sag-preload-reload"), 4000));

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
