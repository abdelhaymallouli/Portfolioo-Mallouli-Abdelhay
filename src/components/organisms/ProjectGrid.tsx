"use client";

import { useMemo, useRef } from "react";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useLocationSuffix } from "@/hooks/useLocationSuffix";
import { useTranslations } from "next-intl";
import { ProjectArchiveCard } from "@/components/molecules/ProjectArchiveCard";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TECH_LABELS } from "@/lib/tech-labels";
import type { ArchiveProject } from "@/data/projects";

const filters = ["all", "web", "desktop", "mobile", "client"] as const;
type Filter = typeof filters[number];

function matches(project: ArchiveProject, filter: Filter) {
  switch (filter) {
    case "all": return true;
    case "client": return project.categories.includes("Website");
    case "web": return project.categories.some(category =>
      ["Website", "Full Stack", "Frontend", "Backend"].includes(category));
    case "desktop": return project.categories.includes("Desktop");
    case "mobile": return project.categories.includes("Mobile");
  }
}

// Keep the URL shareable without adding one history entry for every keystroke.
function update(filter: Filter, query: string) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  if (filter !== "all") url.searchParams.set("filter", filter);
  else url.searchParams.delete("filter");
  url.hash = "";
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event("portfolio:filter"));
}

/**
 * Filterable, searchable archive.
 *
 * Filtering runs client-side over an in-memory array — instant at this scale.
 * Search covers title, tagline, stack labels and categories, so "laravel"
 * matches projects even when the word never appears in the prose.
 */
export function ProjectGrid({ projects }: { projects: ArchiveProject[] }) {
  const t = useTranslations("projects");
  const reduceMotion = useMotionPreference();
  const input = useRef<HTMLInputElement>(null);
  const params = new URLSearchParams(useLocationSuffix().split("#")[0]);
  const query = params.get("q") ?? "";
  const activeCategory = filters.find(id => id === params.get("filter")) ?? "all";

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return projects.filter((project) => {
      if (!matches(project, activeCategory)) {
        return false;
      }
      if (!needle) return true;

      return [
        project.title,
        project.url ?? "",
        project.tagline,
        ...project.stack.map((tech) => TECH_LABELS[tech]),
        ...project.categories,
        ...project.categoryLabels,
        ...(project.stackExtras ?? []),
        project.year,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [projects, query, activeCategory]);

  function reset() {
    update("all", "");
    input.current?.focus({ preventScroll: true });
  }


  return (
    <div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 sm:mt-5">
        <h1 className="text-display-sm font-semibold tracking-tight text-ink sm:text-display-md">
          {t("title")}
        </h1>
        <div className="relative w-full sm:max-w-[18rem]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(event) => update(activeCategory, event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchLabel")}
            className="h-12 w-full rounded-full border border-line-strong bg-white/60 pl-10 pr-12 text-base text-ink transition-colors placeholder:text-muted focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                update(activeCategory, "");
                input.current?.focus();
              }}
              aria-label={t("clearSearch")}
              className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-y border-line-strong py-2">
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="flex flex-wrap items-center gap-1 max-sm:w-full max-[460px]:grid max-[460px]:grid-cols-6"
        >
          {filters.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => update(category, query)}
                aria-pressed={isActive}
                className={cn(
                  "relative isolate min-h-11 cursor-pointer rounded-full px-3 py-2 text-caption font-medium transition-colors duration-200 max-sm:grow max-sm:px-2 max-[460px]:col-span-2 max-[460px]:nth-[n+4]:col-span-3",
                  isActive ? "text-white" : "text-ink hover:bg-black/5",
                )}
              >
                {t(category)}
                {isActive && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "filter-indicator"}
                    transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0, 0, 0.2, 1] }}
                    className="absolute inset-0 -z-10 rounded-full bg-surface-dark"
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-4 max-sm:w-full">
          <p aria-live="polite" className="text-meta text-muted">
            {t("count", { count: filtered.length })}
          </p>
          {(activeCategory !== "all" || query) && (
            <button type="button" onClick={reset} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-caption text-ink hover:underline">
              {t("reset")} <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="relative mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:gap-x-10 xl:gap-y-14">
        <AnimatePresence initial={false} mode="popLayout">
        {/* Keep first paint visible even before animation scripts load. */}
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout={!reduceMotion}
              layoutDependency={filtered}
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0, 0, 0.2, 1] }}
            >
              <ProjectArchiveCard project={project} eager={index === 0} sizes="(min-width: 1440px) 670px, (min-width: 640px) 50vw, 100vw" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="pb-16 pt-8 text-center">
          <p className="text-body text-ink">{t("empty")}</p>
        </div>
      )}
    </div>
  );
}
