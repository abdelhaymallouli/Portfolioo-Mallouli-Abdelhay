"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Expand, ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { Gallery, type Screen } from "./Gallery";

const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/15 focus-visible:outline-white";

export function ScreenPreview({ title, screens }: { title: string; screens: Screen[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const swiped = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const t = useTranslations("caseStudy");
  const screen = screens[index];
  if (!screen) return null;
  function select(next: number) {
    setZoomed(false);
    setIndex((next + screens.length) % screens.length);
  }

  const controls = { screens, index, onSelect: select };
  const swipe = {
    onTouchStart(event: React.TouchEvent) {
      swiped.current = false;
      const point = event.touches[0];
      touch.current = event.touches.length === 1 && !zoomed
        ? { x: point.clientX, y: point.clientY } : null;
    },
    onTouchEnd(event: React.TouchEvent) {
      const start = touch.current;
      touch.current = null;
      if (!start || screens.length < 2) return;
      const point = event.changedTouches[0];
      const dx = point.clientX - start.x;
      const dy = point.clientY - start.y;
      if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.5) return;
      swiped.current = true;
      select(index + (dx < 0 ? 1 : -1));
    },
  };

  function navigate(event: KeyboardEvent) {
    if (screens.length < 2 || zoomed || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step) {
      event.preventDefault();
      select(index + step);
    }
  }

  return (
    <div className="min-w-0" onKeyDown={navigate}>
      <div className="relative @container">
        <button
          type="button"
          aria-haspopup="dialog"
          {...swipe}
          onPointerDown={() => { swiped.current = false; }}
          aria-label={t("preview", { title })}
          onClick={(event) => {
            if (event.detail > 0 && swiped.current) {
              swiped.current = false;
              return;
            }
            setExpanded(true);
            dialog.current?.showModal();
          }}
          className="group block w-full cursor-zoom-in touch-pan-y touch-pinch-zoom text-left focus-visible:outline-white"
        >
          <span className="block overflow-hidden rounded-xl border border-white/25 bg-white/10 p-1.5 shadow-2xl backdrop-blur-sm transition-colors group-hover:bg-white/20 sm:p-2">
            <span className={`relative block overflow-hidden rounded-lg bg-white ${screen.device === "wide" ? "aspect-[2.1]" : "aspect-[1.6]"}`}>
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1440px) 710px, (min-width: 1024px) 53vw, 95vw"
                className="object-cover object-top"
              />
            </span>
          </span>
          <span className="mt-3 inline-flex min-h-11 items-center gap-2 text-caption font-medium text-white/80 transition-colors group-hover:text-white">
            <Expand className="size-4 transition-transform duration-200 motion-safe:group-hover:scale-110" aria-hidden="true" />
            <span className="@max-[335px]:sr-only">{t("screenshots")}</span>
          </span>
        </button>
        <div className="absolute right-0 bottom-0 rounded-full bg-surface-dark/60">
          {screens.length > 1 && <Gallery {...controls} />}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={title}
        data-lenis-prevent
        className="fixed inset-0 m-auto w-[96vw] max-w-6xl max-h-[96dvh] overflow-hidden rounded-2xl bg-surface-dark text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        onClose={() => { swiped.current = false; setExpanded(false); setZoomed(false); }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex max-h-[90dvh] flex-col [@media(max-height:500px)]:max-h-[94dvh]">
          <div className="flex shrink-0 items-center gap-2 p-3 sm:px-5 [@media(max-height:500px)]:py-1">
            <h2 className="mr-auto truncate text-sm font-medium">{title}</h2>
            <button type="button" className={control} aria-label={t(zoomed ? "zoomOut" : "zoomIn")} onClick={() => setZoomed(!zoomed)}>
              {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
            </button>
            <a href={screen.src} className={control} target="_blank" rel="noopener noreferrer" aria-label={t("openScreen", { title })}>
              <ExternalLink className="size-4" />
            </a>
            <button type="button" className={control} aria-label={t("close")} onClick={() => dialog.current?.close()}>
              <X className="size-4" />
            </button>
          </div>
          {expanded && (
            <>
              <div key={screen.src} {...swipe} className={`min-h-0 overflow-auto overscroll-contain bg-white ${zoomed ? "" : "touch-pan-y touch-pinch-zoom"}`} tabIndex={0}>
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={1920}
                  height={1080}
                  sizes={zoomed ? "1920px" : "(min-width: 1200px) 1152px, 96vw"}
                  className={zoomed ? "h-auto w-[200%] max-w-none min-w-[50rem]" : "h-auto w-full"}
                  loading="eager"
                />
              </div>
              <div className="shrink-0 space-y-3 p-3 sm:px-5 [@media(max-height:500px)]:space-y-0 [@media(max-height:500px)]:py-1">
                <p aria-live="polite" className="max-h-[14dvh] overflow-y-auto text-pretty text-caption text-white/80 [@media(max-height:500px)]:sr-only">{screen.caption ?? screen.alt}</p>
                <Gallery {...controls} thumbnails />
              </div>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
