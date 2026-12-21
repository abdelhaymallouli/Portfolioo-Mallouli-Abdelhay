"use client";

import { useSyncExternalStore } from "react";

// Native hash links and the archive's replaceState updates both change the
// destination of the language links without changing the route pathname.
const events = ["popstate", "hashchange", "portfolio:filter"];

function subscribe(notify: () => void) {
  for (const name of events) window.addEventListener(name, notify);
  return () => {
    for (const name of events) window.removeEventListener(name, notify);
  };
}

export function useLocationSuffix() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.search + window.location.hash,
    () => "",
  );
}
