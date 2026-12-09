import { lazy } from "react";

/* After a new deploy, a browser tab that loaded the old build asks for page
   chunks that no longer exist, and React shows a blank page. Catch that once
   and do a full reload so the tab picks up the new build. */
export default function lazyRetry(load) {
  return lazy(() =>
    load().catch((err) => {
      const key = "sag-chunk-reload";
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        window.location.reload();
        return new Promise(() => {}); // wait for the reload
      }
      sessionStorage.removeItem(key);
      throw err;
    }).then((m) => { sessionStorage.removeItem("sag-chunk-reload"); return m; })
  );
}
