"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/data/projects";

export type Screen = ProjectImage & { src: string };

const arrow = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/15 focus-visible:outline-white";

/** Shared navigation keeps the inline preview and the expanded gallery in sync. */
export function Gallery({
  screens, index, onSelect, thumbnails = false,
}: {
  screens: Screen[];
  index: number;
  onSelect: (index: number) => void;
  thumbnails?: boolean;
}) {
  const t = useTranslations("caseStudy");
  const count = screens.length;
  if (count < 2) return null;

  return (
    <div className="flex min-w-0 items-center justify-between gap-2 sm:gap-3">
      <button type="button" className={arrow} onClick={() => onSelect((index + count - 1) % count)} aria-label={t("previous")}>
        <ArrowLeft className="size-4" />
      </button>
      {thumbnails && (
        <div className="relative flex min-w-0 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none]">
          {screens.map((screen, i) => (
            <button
              key={screen.src}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={i === index}
              aria-label={screen.alt}
              ref={(node) => {
                const strip = node?.parentElement;
                if (!node || !strip || index !== i) return;
                // Move the thumbnail strip only, without scrolling the page.
                strip.scrollLeft = node.offsetLeft - (strip.clientWidth - node.offsetWidth) / 2;
              }}
              className={cn(
                "relative h-11 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-20",
                i === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
              )}
            >
              <Image src={screen.src} alt="" fill sizes="80px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
      <span aria-live="polite" aria-atomic="true" className={cn("font-mono text-caption tabular-nums text-white", thumbnails && "sr-only")}>
        <span className="sr-only">{screens[index].alt} </span>
        {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </span>
      <button type="button" className={arrow} onClick={() => onSelect((index + 1) % count)} aria-label={t("next")}>
        <ArrowRight className="size-4" />
      </button>
    </div>
  );
}
