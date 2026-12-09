import { lazy } from "react";

/* Lazy page loader that survives a bad cached copy of a page file.
   1. If the import fails, retry the same file with a cache-busting query
      (gets past a stale or wrongly cached response in the browser).
   2. If that fails too, reload the page once to pick up the newest build. */
export default function lazyRetry(load) {
  return lazy(() =>
    load()
      .catch((err) => {
        const url = String(err && err.message).match(/https?:\/\/\S+\.js/);
        if (url) return import(/* @vite-ignore */ `${url[0]}?r=${Date.now()}`);
        throw err;
      })
      .then((m) => { sessionStorage.removeItem("sag-chunk-reload"); return m; })
      .catch((err) => {
        if (!sessionStorage.getItem("sag-chunk-reload")) {
          sessionStorage.setItem("sag-chunk-reload", "1");
          window.location.reload();
          return new Promise(() => {});
        }
        sessionStorage.removeItem("sag-chunk-reload");
        throw err;
      })
  );
}
