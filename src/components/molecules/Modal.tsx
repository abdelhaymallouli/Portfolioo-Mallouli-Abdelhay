"use client";

import { useEffect, useCallback, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Modal — shared dialog shell.
 *
 * Owns: scroll-lock, Escape handler, backdrop click, portal, and the
 * AnimatePresence enter/exit animation. Each dialog supplies its own
 * content via `children` and its own `aria-labelledby` id.
 *
 * Scroll lock targets `<html>` (not `<body>`) — the form that works
 * correctly with Lenis, which otherwise fights `overflow: hidden` on body.
 *
 * Usage:
 *   <Modal open={open} onClose={onClose} labelId="my-dialog-title">
 *     <h2 id="my-dialog-title">…</h2>
 *     …
 *   </Modal>
 */
export function Modal({
  open,
  onClose,
  labelId,
  closeLabel = "Close",
  /** Max width of the panel — defaults to `max-w-xl`. */
  maxWidth = "max-w-xl",
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** id of the heading element inside the panel, for aria-labelledby. */
  labelId: string;
  closeLabel?: string;
  maxWidth?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  /* ── Scroll lock ─────────────────────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = prev; };
  }, [open]);

  /* ── Keyboard: Escape ─────────────────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* ── Backdrop click ───────────────────────────────────────────── */
  const onBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  /* Render into a portal so z-index is never clipped by any ancestor */
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        /* ── Backdrop ── */
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          onClick={onBackdropClick}
          aria-modal="true"
          role="dialog"
          aria-labelledby={labelId}
          className={cn(
            "fixed inset-0 z-50",
            "flex items-center justify-center p-4 sm:p-6",
            "bg-surface-dark/60 backdrop-blur-md",
          )}
        >
          {/* ── Panel ── */}
          <motion.div
            key="panel"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative w-full",
              maxWidth,
              "rounded-3xl border border-line bg-card shadow-lift",
              "overflow-hidden",
            )}
          >
            {/* Top accent gradient bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
            />

            {/* Scrollable inner area */}
            <div className="max-h-[85vh] overflow-y-auto p-7 sm:p-8">
              {/* Close button — absolute so callers don't have to manage it */}
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className={cn(
                  "absolute right-6 top-6 shrink-0",
                  "grid h-9 w-9 place-items-center rounded-xl",
                  "text-muted border border-transparent",
                  "transition-all duration-200 ease-out",
                  "hover:border-line-strong hover:bg-hover hover:text-ink",
                )}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
