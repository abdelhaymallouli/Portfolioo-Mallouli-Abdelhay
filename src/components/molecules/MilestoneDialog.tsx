"use client";

import { useTranslations } from "next-intl";
import { Chip } from "@/components/atoms/Chip";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Modal } from "@/components/molecules/Modal";
import { cn } from "@/lib/utils";

export interface MilestoneDetail {
  year: string;
  kind: string;
  title: string;
  meta: string;
  detail: string;
  details?: string[];
  tech?: string[];
  certificate?: { name: string; url?: string };
}

const KIND_PILL: Record<string, string> = {
  Education: "bg-dusty-green/15 text-dusty-green border border-dusty-green/30",
  Role:      "bg-ink/10 text-ink border border-ink/20",
  Outlook:   "bg-line-strong/20 text-muted border border-line-strong",
};

/**
 * MilestoneDialog — content panel for a journey milestone.
 *
 * The dialog shell (scroll-lock, Escape, backdrop, portal, AnimatePresence)
 * lives in `Modal`. This component is content only.
 */
export function MilestoneDialog({
  milestone,
  onClose,
}: {
  milestone: MilestoneDetail | null;
  onClose: () => void;
}) {
  const t = useTranslations("journey");

  return (
    <Modal
      open={milestone !== null}
      onClose={onClose}
      labelId="milestone-dialog-title"
      closeLabel={t("close")}
    >
      {milestone && (
        <>
          {/* ── Header ── */}
          <div className="flex items-start justify-between gap-4 pr-10">
            <div className="flex-1 min-w-0">
              {/* Year + kind badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-ink px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.1em] text-accent-warm">
                  {milestone.year}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
                    KIND_PILL[milestone.kind] ?? KIND_PILL.Outlook,
                  )}
                >
                  {t(`kind.${milestone.kind}`)}
                </span>
              </div>

              {/* Title */}
              <h2
                id="milestone-dialog-title"
                className="mt-4 text-xl font-semibold leading-snug tracking-tight text-ink"
              >
                {milestone.title}
              </h2>

              {/* Meta */}
              {milestone.meta && (
                <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                  {milestone.meta}
                </p>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="mt-6 border-t border-line" />

          {/* ── Summary ── */}
          {milestone.detail && (
            <p className="mt-5 text-pretty text-body leading-[1.7] text-secondary">
              {milestone.detail}
            </p>
          )}

          {/* ── Detail points ── */}
          {milestone.details && milestone.details.length > 0 && (
            <ul className="mt-6 flex flex-col gap-3.5 border-t border-line pt-6">
              {milestone.details.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-pretty text-body leading-[1.65] text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {point}
                </li>
              ))}
            </ul>
          )}

          {/* ── Tech stack ── */}
          {milestone.tech && milestone.tech.length > 0 && (
            <div className="mt-6 border-t border-line pt-6">
              <Eyebrow as="p" size="xs" className="mb-3">
                {t("stack")}
              </Eyebrow>
              <ul className="flex flex-wrap gap-2">
                {milestone.tech.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Certificate ── */}
          {milestone.certificate && (
            <div className="mt-6 border-t border-line pt-6">
              {milestone.certificate.url ? (
                <a
                  href={milestone.certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span className="link-underline">
                    {milestone.certificate.name}
                  </span>
                </a>
              ) : (
                <p className="text-sm text-muted">
                  {milestone.certificate.name}
                </p>
              )}
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
