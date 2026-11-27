"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";

const EASE = [0, 0, 0.2, 1] as const;

/**
 * Framer-driven link, so the anchor itself can own motion states. Wraps the
 * locale-aware `Link` rather than `next/link`, so a German reader clicking a
 * project stays under `/de`.
 */
const MotionLink = motion.create(Link);

/**
 * Image-led project tile for the showcase grid.
 *
 * Desktop (md+): title/tagline panel fades in on hover/focus over a glass scrim.
 * Mobile (<md):  a persistent gradient label at the bottom of every card ensures
 *                the title is always visible — touch devices have no hover state,
 *                so the animated overlay would leave the cards unlabeled.
 *
 * Framer Motion drives the desktop overlay because the panel and its two rows
 * stagger, which `:hover` alone cannot sequence.
 *
 * The variants live on the anchor rather than a wrapper: `whileFocus` fires
 * only for the element that actually receives focus, so a wrapper would leave
 * the panel unreachable by keyboard. One anchor per tile = one tab stop, and
 * hover state and focus state share the same variant.
 */
export function ProjectShowcaseCard({
  project,
  className,
  priority = false,
  sizes,
}: {
  project: Project;
  className?: string;
  /** Set on the first tile only — it sits in the LCP path. */
  priority?: boolean;
  sizes: string;
}) {
  const t = useTranslations("showcase");
  const reduceMotion = useReducedMotion();
  const image = project.cover ?? project.gallery?.[0];

  /*
   * Reduced motion pins the panel open instead of animating it in. Hiding
   * content behind a transition someone has opted out of would make it
   * unreachable, so the trade is a busier grid for a legible one.
   */
  const panel = {
    hidden: { opacity: reduceMotion ? 1 : 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };

  const row = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className={cn("group relative", className)}>
      <MotionLink
        href={`/projects/${project.slug}`}
        className="block h-full w-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        initial="hidden"
        whileHover="visible"
        whileFocus="visible"
        animate={reduceMotion ? "visible" : undefined}
      >
        <div className="relative h-full w-full overflow-hidden rounded-3xl bg-subtle">
          {image?.src ? (
            <Image
              src={image.src}
              alt=""
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            /* No screenshot yet — the title still has to carry the tile. */
            <div className="flex h-full w-full items-center justify-center p-8">
              <span className="text-center text-lg font-medium text-muted">
                {project.title}
              </span>
            </div>
          )}

          {/*
           * Desktop hover overlay (md+ with true hover capability): fades in on
           * hover/focus via Framer variants. Hidden on touch devices even at
           * tablet/desktop widths (e.g. 768px iPad) so the persistent label
           * below stays visible where hover never fires.
           */}
          <motion.div
            variants={panel}
            transition={{ duration: 0.3, ease: EASE }}
            className="surface-glass absolute inset-0 hidden flex-col justify-between rounded-3xl p-6 [@media(hover:hover)]:md:flex md:p-8"
          >
            <motion.div
              variants={row}
              transition={{ duration: 0.4, ease: EASE }}
              className="space-y-2"
            >
              {/*
               * A real heading, not a styled <p> — this is the accessible
               * name for the tile and belongs in the document outline.
               */}
              <h3 className="text-2xl font-medium leading-8 tracking-tight text-white">
                {project.title}
              </h3>
              <p className="text-pretty text-base leading-6 text-white/80">
                {project.tagline}
              </p>
            </motion.div>

            <motion.div
              variants={row}
              transition={{ duration: 0.4, ease: EASE }}
              className="flex w-full items-end justify-between gap-4"
            >
              <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                {t("viewProject")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-right text-sm font-medium text-white/80">
                {project.categories.slice(0, 2).join(", ")}
              </span>
            </motion.div>
          </motion.div>

          {/*
           * Persistent label — always visible on mobile AND on touch devices
           * at any viewport width where `@media (hover: hover)` is false.
           * Hidden only on md+ devices that actually support pointer hover.
           */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 rounded-b-3xl bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-12 [@media(hover:hover)]:md:hidden"
          >
            <p className="text-base font-semibold leading-snug tracking-tight text-white">
              {project.title}
            </p>
            <p className="mt-1 line-clamp-2 text-sm leading-5 text-white/70">
              {project.tagline}
            </p>
            <p className="mt-1.5 text-xs font-medium text-white/50">
              {project.categories.slice(0, 2).join(", ")}
            </p>
          </div>
        </div>
      </MotionLink>
    </div>
  );
}
