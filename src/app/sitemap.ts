import type { MetadataRoute } from "next";
import { localisedPath, routing } from "@/i18n/routing";
import { SITE } from "@/data/content";
import { VISIBLE_PROJECTS } from "@/data/projects";

/**
 * Sitemap, derived from the same project list and locale config the pages
 * render from — a hand-maintained copy would silently go stale the first time
 * a slug or a locale changed.
 *
 * Each entry carries `alternates.languages` so search engines treat the
 * English and German URLs as translations of one page rather than as duplicate
 * content competing with each other.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string, locale: string) =>
    new URL(localisedPath(path, locale), SITE.url).href;
  const pages = [
    "", "/projects",
    ...VISIBLE_PROJECTS.map(({ slug }) => "/projects/" + slug),
  ];

  return pages.flatMap((path) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, absolute(path, locale)]),
    );
    languages["x-default"] = absolute(path, routing.defaultLocale);
    return routing.locales.map((locale) => ({
      url: absolute(path, locale),
      alternates: { languages },
    }));
  });
}
