"use client";

import { useEffect } from "react";

/** Registers the offline shell. Development is skipped so stale files never hide a change. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // The app works without it; only the offline emergency page is lost.
    });
  }, []);

  return null;
}
