"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

let activeScroll: Lenis | undefined;

export function scrollToTop() {
  document.getElementById("main")?.focus({ preventScroll: true });
  if (activeScroll) activeScroll.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0 });
}

/** Touch and reduced-motion visitors use native scrolling and skip the download. */
export function SmoothScroll() {
  useEffect(() => {
    const native = window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)");
    let disposed = false;

    async function sync() {
      if (native.matches) {
        activeScroll?.destroy();
        activeScroll = undefined;
        return;
      }
      const { default: Lenis } = await import("lenis");
      if (disposed || native.matches || activeScroll) return;
      activeScroll = new Lenis({
        autoRaf: true,
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
    }

    void sync();
    native.addEventListener("change", sync);
    return () => {
      disposed = true;
      native.removeEventListener("change", sync);
      activeScroll?.destroy();
      activeScroll = undefined;
    };
  }, []);

  return null;
}
