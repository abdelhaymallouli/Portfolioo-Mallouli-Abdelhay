"use client";

import { useEffect, useState } from "react";

/** Highlight the section crossing the reading line, leaving the hero unselected. */
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let observer: IntersectionObserver;

    function observeSections() {
      observer?.disconnect();
      const height = window.innerHeight;
      const line = Math.round(height * 0.35);
      // IntersectionObserver only reports changes, so retain unchanged sections.
      const visible = new Set<Element>();

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          setActiveId(elements.find((element) => visible.has(element))?.id ?? "");
        },
        { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` },
      );

      elements.forEach((element) => observer.observe(element));
    }

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [ids]);

  return activeId;
}
