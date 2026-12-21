"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEventHandler, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Native modal focus containment, Escape handling and return to the opener. */
export function Modal({
  open,
  onClose,
  labelId,
  closeLabel = "Close",
  maxWidth = "max-w-xl",
  inset = true,
  onKeyDown,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelId: string;
  closeLabel?: string;
  maxWidth?: string;
  inset?: boolean;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const [closing, setClosing] = useState(false);
  const dismiss = () => reduceMotion ? onClose() : setClosing(true);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby={labelId}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className={cn(
        "fixed inset-0 m-auto w-[calc(100%-2rem)] max-h-[96dvh] overflow-hidden rounded-3xl bg-transparent text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-md",
        maxWidth,
        !inset && "max-sm:top-auto max-sm:mb-0 max-sm:w-full max-sm:max-w-full max-sm:rounded-b-none",
      )}
    >
      {open && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={closing ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
          onAnimationComplete={() => { if (closing) onClose(); }}
          transition={{ duration: reduceMotion ? 0 : closing ? 0.22 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden bg-card"
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label={closeLabel}
            className="absolute top-3 right-3 [@media(max-height:540px)]:top-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-primary hover:bg-primary"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          <div className={cn(inset && "max-h-[85dvh] overflow-y-auto overscroll-contain p-5 sm:p-8")}>
            {children}
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
