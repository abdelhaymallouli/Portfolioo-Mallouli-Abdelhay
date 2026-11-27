"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/atoms/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { TECH } from "@/lib/tech-icons";
import { ECOSYSTEM_EXTRAS, ECOSYSTEM_TECH } from "@/data/skills";

/**
 * Technologies section — mirrors the "Trusted by fast-growing startups"
 * logo-grid pattern from the reference, adapted for a developer portfolio.
 *
 * Icons come from the central TECH registry and lists come from `@/data/skills`.
 */

export function Skills() {
  const t = useTranslations("skills");

  return (
    <section
      id="skills"
      className="relative w-full border-t border-line bg-canvas py-12 md:py-16"
    >
      <Container className="max-w-7xl">
        {/* Label matching the reference's mono uppercase eyebrow */}
        <Reveal offset={8}>
          <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {t("title")}
          </p>
        </Reveal>

        {/* Icon grid */}
        <RevealGroup
          as="div"
          className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-4 md:gap-x-10 md:gap-y-6"
          stagger={0.02}
        >
          {ECOSYSTEM_TECH.map((key) => {
            const { Icon, label } = TECH[key];
            return (
              <RevealItem key={key}>
                <div
                  className="group flex items-center gap-2.5 rounded-xl border border-line bg-card px-4 py-2.5 shadow-subtle/40 transition-all duration-300 hover:scale-105 hover:border-line-strong hover:shadow-lift"
                  style={{ perspective: "800px" }}
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-muted transition-colors duration-200 group-hover:text-ink"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold tracking-tight text-muted transition-colors duration-200 group-hover:text-ink">
                    {label}
                  </span>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Divider */}
        <div className="mx-auto mt-6 h-px max-w-3xl bg-gradient-to-r from-transparent via-line-strong to-transparent" />

        {/* Plain-text extras — tools without a logo mark */}
        <RevealGroup
          as="div"
          className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-3 gap-y-3"
          stagger={0.015}
        >
          {ECOSYSTEM_EXTRAS.map((extra) => (
            <RevealItem key={extra}>
              <span className="rounded-full border border-line bg-card px-4 py-1.5 text-xs font-medium tracking-wide text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink">
                {extra}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
