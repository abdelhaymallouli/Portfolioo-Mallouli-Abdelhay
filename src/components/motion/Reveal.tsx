"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const threshold = 0.2;
let observer: IntersectionObserver | undefined;

// One native observer for the page. CSS handles the same 450ms rise and fade.
function observe(element: HTMLDivElement) {
  observer ??= new IntersectionObserver((entries, current) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < threshold) continue;
      current.unobserve(target);
      target.classList.add("reveal-visible");
    }
  }, { threshold });
  observer.observe(element);
  return () => observer?.unobserve(element);
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  offset = 12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) return observe(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--rise": `${offset}px`, "--delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
