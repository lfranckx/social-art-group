/* GA4 events. Safe no-op until GA4 (gtag) is added to index.html. */
export function track(event, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", event, params);
}
