"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";

/**
 * Click-to-copy email.
 *
 * Degrades silently where the Clipboard API is unavailable (insecure origins,
 * older browsers) — the address stays visible and selectable, so the worst
 * case is plain text rather than a dead control.
 */
export function CopyEmail({
  email,
  /** `dark` inverts the control for the inverted contact panel. */
  tone = "light",
}: {
  email: string;
  tone?: "light" | "dark";
}) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — leave the address selectable.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={[
        "inline-flex min-h-12 max-w-full items-center gap-2.5 rounded-lg border px-3 py-2 [overflow-wrap:anywhere] sm:px-4",
        "font-mono text-caption max-[360px]:gap-1.5 max-[360px]:px-2 max-sm:font-sans max-sm:text-sm",
        "transition-all duration-200 ease-out",
        tone === "dark"
          ? "border-white/25 bg-white/5 text-white/70 hover:border-white/40 hover:bg-white/10 hover:text-white"
          : "border-line bg-card text-secondary hover:border-line-strong hover:bg-hover hover:text-ink",
        // Matches the Button contract — this control sits beside one.
        "active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      ].join(" ")}
    >
      <span className="select-text">{email}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? t("emailCopied") : ""}
      </span>
    </button>
  );
}
