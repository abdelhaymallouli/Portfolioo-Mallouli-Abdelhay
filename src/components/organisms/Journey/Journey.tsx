"use client";

import { useRef, useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import {
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Container, Section } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";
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

/**
 * Journey — composes the career timeline section:
 * scroll progress tracking, serpentine spine, milestone cards, and detail modal.
 */
export function Journey() {
  const t = useTranslations("journey");
  const tCareer = useTranslations("career");
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Milestone | null>(null);
  const milestones = useMemo(() => buildMilestones(tCareer), [tCareer]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.85"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const spineClip = useTransform(progress, (v) => {
    const pct = Math.min(100, Math.max(0, v * 100));
    return `inset(0 0 ${100 - pct}% 0)`;
  });

  return (
    <Section id="journey" tone="subtle">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div ref={trackRef} className="relative mt-16 lg:mt-24">
          <JourneySpine
            count={milestones.length}
            spineClip={spineClip}
            reduceMotion={Boolean(reduceMotion)}
          />

          <ol className="relative">
            {milestones.map((milestone, index) => (
              <JourneyCard
                key={`${milestone.year}-${milestone.title}`}
                milestone={milestone}
                index={index}
                count={milestones.length}
                progress={progress}
                reduceMotion={Boolean(reduceMotion)}
                onOpen={setOpen}
              />
            ))}
          </ol>
        </div>
      </Container>

      <MilestoneDialog milestone={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
