"use client";

import { useRef } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useMotionPreference } from "@/hooks/useMotionPreference";

/**
 * Reading-progress bar pinned to the top of the viewport.
 *
 * Driven by `scaleX` on the GPU rather than animating `width`, so it never
 * triggers layout during scroll. Skips spring smoothing when reduced motion
 * is preferred.
 */
export function ScrollProgress() {
  const reduceMotion = useMotionPreference();
  const bar = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(reduceMotion ? scrollYProgress : scaleX, "change", (value) => {
    if (bar.current) bar.current.style.transform = `scaleX(${value})`;
  });

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
    />
  );
}
