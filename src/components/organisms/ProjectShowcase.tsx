import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { ButtonLink } from "@/components/atoms/Button";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProjectShowcaseCard } from "@/components/molecules/ProjectShowcaseCard";
import { localisedPath } from "@/i18n/routing";
import { Reveal } from "@/components/motion/Reveal";
import {
  getLocalizedFeaturedProjects,
  VISIBLE_PROJECTS,
} from "@/data/projects";

/**
 * Column spans on a 14-track bed, cycling 9/5 then 5/9.
 *
 * Fourteen columns rather than twelve is what makes the asymmetry work: 9+5
 * splits the row roughly 64/36, a ratio that reads as deliberate composition.
 * The same split on twelve columns lands on 8+4, which is exactly two thirds
 * and reads as a plain sidebar layout instead.
 *
 * Alternating the wide tile between left and right stops the grid settling
 * into a rhythm the eye can predict and skip past.
 */
const SPANS = [
  "sm:col-span-7 lg:col-span-9",
  "sm:col-span-7 lg:col-span-5",
  "sm:col-span-7 lg:col-span-5",
  "sm:col-span-7 lg:col-span-9",
] as const;

/** `sizes` must track SPANS, or the browser fetches the wrong candidate. */
const SIZES = [
  "(min-width: 1024px) 64vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw",
  "(min-width: 1024px) 64vw, (min-width: 640px) 50vw, 100vw",
] as const;

/**
 * Image-led grid of featured work.
 *
 * This is the visual hook and the only project surface on the home page —
 * imagery first, with the written detail living on each case-study route.
 */
export async function ProjectShowcase() {
  const locale = await getLocale();
  const t = await getTranslations("showcase");
  const featured = getLocalizedFeaturedProjects(locale);

  return (
    <section
      id="work"
      className="py-section-sm md:py-section"
    >
      <Container>
        <SectionHeading title={t("heading")} />
        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:mt-8 sm:grid-cols-14 lg:gap-5">
          {featured.slice(0, 4).map((project, index) => {
            const spanClass =
              featured.length === 1
                ? "col-span-1 sm:col-span-14 [--tile:clamp(18rem,55vw,37.5rem)]"
                : `${SPANS[index % SPANS.length]} [--tile:clamp(15rem,74vw,23rem)] sm:[--tile:clamp(15rem,34vw,20rem)] lg:[--tile:clamp(19rem,31vw,25rem)]`;
            const sizeValue =
              featured.length === 1
                ? "(min-width: 1024px) 90vw, 100vw"
                : SIZES[index % SIZES.length];

            return (
              <Reveal
                key={project.slug}
                delay={index * 0.05}
                offset={16}
                className={spanClass}
              >
                {/*
                 * No `priority`: this grid sits below the fold on every
                 * viewport, so eager-loading it would compete with the hero for
                 * the preload slot without ever being the LCP element.
                 */}
                <ProjectShowcaseCard
                  project={project}
                  sizes={sizeValue}
                  className="h-full"
                />
              </Reveal>
            );
          })}
        </div>

        {/*
         * The only route to the full archive now that the case-study section
         * is gone — without it the four featured tiles are a dead end.
         */}
        <Reveal delay={0.1} className="mt-8 sm:mt-10">
          <ButtonLink href={localisedPath("/projects", locale)} variant="secondary" className="min-h-12 max-sm:w-full">
            {t("viewAll", { count: VISIBLE_PROJECTS.length })}
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
