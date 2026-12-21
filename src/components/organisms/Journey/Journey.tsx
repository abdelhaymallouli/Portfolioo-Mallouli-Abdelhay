"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { Container, Section } from "@/components/atoms/Container";
import { HeroBackdrop } from "@/components/atoms/HeroBackdrop";
import { JourneyArc } from "@/components/atoms/JourneyArc";
import { buildMilestones, type Milestone } from "@/utils/career";
import { JourneySpine } from "./JourneySpine";
import { JourneyCard } from "./JourneyCard";

const MilestoneDialog = dynamic(
  () =>
    import("@/components/molecules/MilestoneDialog").then(
      (mod) => mod.MilestoneDialog,
    ),
  { ssr: false },
);

/** The timeline stays readable independently of scroll position. */
export function Journey() {
  const t = useTranslations("journey");
  const tCareer = useTranslations("career");
  const reduceMotion = useMotionPreference();
  const trackRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Milestone | null>(null);
  const milestones = useMemo(() => buildMilestones(tCareer), [tCareer]);

  const entries = milestones.filter(({ kind }) => kind !== "Outlook");
  const spine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = trackRef.current;
    const line = spine.current;
    if (!list || !line) return;
    const rows = Array.from(list.children) as HTMLLIElement[];
    let boundaries: number[] = [];
    let last = -1;

    // Track the viewport centre only while the timeline is close to the screen.
    function update() {
      const { top, height } = list!.getBoundingClientRect();
      if (!height) return;
      const position = window.innerHeight / 2 - top;
      const progress = Math.min(1, Math.max(0, position / height));
      if (!reduceMotion) line!.style.transform = `scaleY(${progress})`;
      const index = Math.max(0, boundaries.findLastIndex((offset) => offset <= position));
      if (index !== last) {
        last = index;
        setActive(index);
      }
    }

    const sizes = new ResizeObserver(() => {
      boundaries = rows.map((row) => row.offsetTop);
      update();
    });
    function stop() {
      sizes.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return stop();
      for (const row of rows) sizes.observe(row);
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    }, { rootMargin: "300px 0px" });
    visibility.observe(list);
    return () => {
      stop();
      visibility.disconnect();
    };
  }, [milestones, reduceMotion]);

  return (
    <Section id="journey" tone="subtle" className="scroll-mt-12 pb-0 md:pb-0">
      <Container className="grid items-start gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <header className="relative isolate overflow-hidden rounded-3xl bg-surface-dark text-white md:sticky md:top-28 [@media(max-height:560px)]:static">
          <HeroBackdrop />
          <div className="relative p-6 pb-0 lg:p-9 lg:pb-0">
            <h2 className="section-title">
              {t("title")}
            </h2>
            <p className="mt-3 max-w-[35ch] text-pretty text-meta leading-6 text-white/75">
              {t("description")}
            </p>
          </div>
          <div className="mt-4 sm:mt-6 lg:mt-10">
            <JourneyArc active={active} count={milestones.length} />
          </div>
          <div aria-hidden="true" className="relative flex items-end justify-between gap-4 bg-surface-dark px-6 pb-6 lg:px-9 lg:pb-9">
            <span key={milestones[active].year} className="motion-safe:animate-[journey-year_200ms_ease-out] text-[clamp(2.75rem,5.2vw,4.75rem)] font-medium leading-none tracking-[-0.06em]">
              {milestones[active].kind === "Outlook" ? "→" : milestones[active].year}
            </span>
            <span className="mb-1 font-mono text-xs text-white/65">
              {milestones[active].kind === "Outlook" ? t("kind.Outlook") : (
                <>
                  <span className="text-primary">{String(active + 1).padStart(2, "0")}</span>
                  {" / "}{String(entries.length).padStart(2, "0")}
                </>
              )}
            </span>
          </div>
        </header>

        <div className="relative min-w-0">
          <JourneySpine ref={spine} reduceMotion={reduceMotion} />
          <ol ref={trackRef} className="relative">
            {milestones.map((milestone, index) => (
              <JourneyCard
                key={milestone.sortKey}
                milestone={milestone}
                active={index === active}
                onOpen={setOpen}
              />
            ))}
          </ol>
        </div>
      </Container>

      {open && (
        <MilestoneDialog
          entries={entries}
          stopCount={milestones.length}
          index={entries.findIndex((item) => item.sortKey === open.sortKey)}
          onSelect={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}
