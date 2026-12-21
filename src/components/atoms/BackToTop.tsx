"use client";

import { scrollToTop } from "@/components/providers/SmoothScroll";
import { ArrowUp } from "lucide-react";

export function BackToTop({ label }: { label: string }) {
  return (
    <button type="button" onClick={scrollToTop} aria-label={label}
      className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-ink motion-safe:transition-transform motion-safe:hover:scale-105">
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
