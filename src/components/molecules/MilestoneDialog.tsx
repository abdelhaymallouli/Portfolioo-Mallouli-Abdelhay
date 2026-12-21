"use client";

import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { HeroBackdrop } from "@/components/atoms/HeroBackdrop";
import { JourneyArc } from "@/components/atoms/JourneyArc";
import { Technology } from "@/components/atoms/Technology";
import { Modal } from "@/components/molecules/Modal";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { SiGithub } from "@/lib/icons";
import type { Milestone } from "@/utils/career";

const control = "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium transition-colors hover:bg-black/5 aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent";
const twoDigits = (value: number) => String(value).padStart(2, "0");

function MilestoneBody({ entry }: { entry: Milestone }) {
  const t = useTranslations("journey");
  const { kind, detail, headings, details, tech, certificate, source } = entry;
  const internship = kind === "Role";

  return (
    <div className="space-y-5 px-5 py-6 sm:space-y-6 sm:px-9 sm:py-7">
      <p className="text-pretty text-base leading-6 tracking-tight text-ink sm:text-[17px] sm:leading-7">{detail}</p>
      {internship && !!details?.length && (
        <section>
          <h3 className="mb-2 text-base font-semibold tracking-tight">{t("work")}</h3>
          <dl className="divide-y divide-line-strong">
            {details.map((point, i) => (
              <div key={point} className="grid gap-1 py-3 last:pb-0 text-[0.9375rem] leading-relaxed sm:grid-cols-[30%_1fr] sm:gap-4">
                <dt className="font-semibold tracking-tight">{headings?.[i]}</dt>
                <dd className="text-pretty text-ink">{point}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {!internship && !!details?.length && (
        <p className="text-pretty text-meta leading-6 text-ink">{details.join(" ")}</p>
      )}
      {!!tech?.length && (
        <ul aria-label={internship ? t("stack") : t("skills")}
          className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5 text-sm text-ink/85">
          {tech.map(label => <li key={label} className="flex"><Technology label={label} /></li>)}
        </ul>
      )}
      {certificate && (
        <div className="flex items-center gap-2.5 text-sm">
          <Award className="size-5 shrink-0" aria-hidden="true" />
          {certificate.url ? (
            <a href={certificate.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 font-medium hover:underline">
              {certificate.name} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          ) : certificate.name}
        </div>
      )}
      {source && (
        <a href={source} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-surface-dark px-4 text-sm font-medium text-white transition-colors hover:bg-primary hover:text-ink">
          <SiGithub className="size-4 shrink-0" aria-hidden="true" />
          {t("source")}
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function MilestoneDialog({
  entries,
  stopCount,
  index,
  onSelect,
  onClose,
}: {
  entries: Milestone[];
  stopCount: number;
  index: number;
  onSelect: (milestone: Milestone) => void;
  onClose: () => void;
}) {
  const t = useTranslations("journey");
  const [direction, setDirection] = useState(0);
  const reduce = useMotionPreference();
  const entry = entries[index];
  if (!entry) return null;

  function move(step: number) {
    // Keep boundary controls focusable so the opposite arrow key still works.
    const next = entries[index + step];
    if (!next) return;
    setDirection(step);
    onSelect(next);
  }

  function navigate(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  const enter = reduce || !direction ? false : { x: direction * 18, opacity: 0.3 };
  return (
    <Modal open onClose={onClose} onKeyDown={navigate} labelId="milestone-title"
      closeLabel={t("close")} maxWidth="max-w-[43rem]" inset={false}>
      <div className="flex max-h-[92dvh] flex-col sm:max-h-[90dvh]">
        <header className="relative isolate shrink-0 overflow-hidden bg-surface-dark text-white">
          <HeroBackdrop />
          <div className="relative px-5 pt-6 [@media(max-height:670px)]:pb-4 sm:px-9 sm:pt-7 [@media(max-height:540px)]:py-3">
            <motion.div key={entry.sortKey} initial={enter} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : 0.26 }}>
              <h2 id="milestone-title" aria-live="polite" className="content-title pr-12 [overflow-wrap:anywhere] [@media(max-height:540px)]:text-lg">
                {entry.title}
              </h2>
              <p className="mt-2 text-pretty text-sm leading-5 text-white/80 [@media(max-height:540px)]:mt-0 [@media(max-height:540px)]:inline [@media(max-height:540px)]:text-xs">{entry.meta}{entry.remote && ` · ${t("remote")}`}</p>
              <p className="mt-1.5 text-meta text-white/80 [@media(max-height:540px)]:ml-3 [@media(max-height:540px)]:inline">{t(`kind.${entry.kind}`)} · {entry.period}</p>
            </motion.div>
          </div>
          <div className="mt-2 [@media(max-height:670px)]:hidden">
            <JourneyArc compact active={index} count={stopCount} />
          </div>
        </header>
        <motion.div key={entry.sortKey} initial={enter} animate={{ x: 0, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.26 }}
          tabIndex={0} className="min-h-0 focus-visible:outline-offset-[-3px] overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          <MilestoneBody entry={entry} />
        </motion.div>
        <nav aria-label={t("title")} className="flex shrink-0 items-center justify-between gap-2 border-t border-line bg-subtle px-3 py-2 pb-[max(.5rem,env(safe-area-inset-bottom))] sm:px-7">
          <button type="button" className={control} aria-disabled={index === 0} onClick={() => move(-1)} aria-label={t("previous")}>
            <ArrowLeft className="size-4" aria-hidden="true" /> {t("prevShort")}
          </button>
          <span className="font-mono text-caption tabular-nums text-muted">{twoDigits(index + 1)} / {twoDigits(entries.length)}</span>
          <button type="button" className={control} aria-disabled={index === entries.length - 1} onClick={() => move(1)} aria-label={t("next")}>
            {t("nextShort")} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </Modal>
  );
}
