import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/* Background per page, faded via the body transition in tokens.css:
   home = black, roster + artist pages = light, agency = stone. */
export default function PageTheme() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const theme = pathname.startsWith("/artists") || pathname.startsWith("/partnerships")
      ? "light"
      : pathname.startsWith("/agency")
      ? "stone"
      : "dark";
    document.body.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#ffffff" : "#000000");
  }, [pathname]);
  return null;
}
