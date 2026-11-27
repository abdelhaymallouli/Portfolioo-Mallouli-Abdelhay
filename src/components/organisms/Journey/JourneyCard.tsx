"use client";

import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/atoms/Card";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Chip } from "@/components/atoms/Chip";
import type { Milestone, MilestoneKind } from "@/utils/career";

const KIND_RAIL: Record<MilestoneKind, string> = {
  Education: "from-dusty-green",
  Role: "from-ink",
  Outlook: "from-line-strong",
};

const KIND_DOT_RING: Record<MilestoneKind, string> = {
  Education: "ring-dusty-green/60",
  Role: "ring-ink/60",
  Outlook: "ring-line-strong",
};

const KIND_DOT_BG: Record<MilestoneKind, string> = {
  Education: "bg-dusty-green",
  Role: "bg-ink",
  Outlook: "bg-line-strong",
};

/**
 * JourneyCard — renders a single milestone card and its timeline node.
 */
export function JourneyCard({
  milestone,
  index,
  count,
  progress,
  reduceMotion,
  onOpen,
}: {
  milestone: Milestone;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
  onOpen: (m: Milestone) => void;
}) {
  const t = useTranslations("journey");
  const hasMore = Boolean(
    milestone.details?.length || milestone.certificate || milestone.tech?.length,
  );

  const left = index % 2 === 0;
  const start = index / count;
  const settled = start + (1 / count) * 0.4;

  const opacity = useTransform(progress, [start, settled], [0, 1]);
  const y = useTransform(progress, [start, settled], [20, 0]);

  return (
    <li
      className={cn(
        "relative mb-8 last:mb-0",
        /*
         * Fixed height, not `min-h`: the spine places every dot at an equal
         * fraction of the track, so rows must share the same height.
         */
        "lg:mb-0 lg:flex lg:h-[26rem] lg:items-center",
        left ? "lg:justify-start" : "lg:justify-end",
      )}
    >
      <motion.div
        style={reduceMotion ? undefined : { opacity, y }}
        className={cn(
          "relative w-full lg:w-[34%]",
          reduceMotion && "opacity-100",
        )}
      >
        {/* ── Dot: sits on the curve at the card's inner edge ── */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 z-20 hidden lg:block",
            "-translate-y-1/2 rounded-full",
            "h-4 w-4 ring-2 ring-offset-2 ring-offset-subtle shadow-[0_0_10px_2px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]",
            KIND_DOT_RING[milestone.kind],
            KIND_DOT_BG[milestone.kind],
            left ? "-right-2" : "-left-2",
          )}
        />

        {/* ── Card ── */}
        <Card
          className={cn(
            "group/card relative overflow-hidden",
            "shadow-subtle transition-all duration-300 ease-out",
            "hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift",
            milestone.kind === "Outlook" && "border-dashed",
          )}
        >
          {/* Left rail */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b to-transparent",
              KIND_RAIL[milestone.kind],
            )}
          />

          {/* Hover corner wash */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover/card:opacity-100"
          />

          <div className="relative p-6 pl-7 sm:p-7 sm:pl-8">
            {/* Header row: year pill + kind label */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span
                className={cn(
                  "inline-flex items-center rounded-md px-2.5 py-0.5",
                  "bg-ink font-mono text-micro font-bold tracking-[0.1em] text-accent-warm",
                )}
              >
                {milestone.year}
              </span>
              <Eyebrow as="span" size="xs">
                {t(`kind.${milestone.kind}`)}
              </Eyebrow>
            </div>

            <h3 className="mt-5 text-balance text-title font-semibold leading-[1.25] tracking-tight text-ink">
              {milestone.title}
            </h3>

            {milestone.meta && (
              <p className="mt-2 font-mono text-caption text-muted">
                {milestone.meta}
              </p>
            )}

            {milestone.detail && (
              <p className="mt-4 max-w-[46ch] text-pretty text-body leading-[1.65] text-secondary">
                {milestone.detail}
              </p>
            )}

            {milestone.tags && milestone.tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {milestone.tags.map((tag) => (
                  <li key={tag}>
                    <Chip size="sm">{tag}</Chip>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
              {hasMore && (
                <button
                  type="button"
                  onClick={() => onOpen(milestone)}
                  className={cn(
                    "inline-flex items-center gap-1.5",
                    "text-meta font-medium text-ink",
                    "after:absolute after:inset-0 after:content-['']",
                    "transition-colors hover:text-accent",
                    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                  )}
                >
                  <span className="link-underline">{t("seeMore")}</span>
                  <Plus
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/card:rotate-90"
                    aria-hidden="true"
                  />
                </button>
              )}

              <span
                aria-hidden="true"
                className="ml-auto shrink-0 font-mono text-micro tabular-nums tracking-[0.05em] text-muted"
              >
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>
        </Card>
      </motion.div>
    </li>
  );
}
