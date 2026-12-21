import type { Metadata } from "next";
import { SITE } from "@/data/content";
import { localeAlternates, localisedPath } from "@/i18n/routing";

export function pageMetadata(path: string, locale: string, title: string, description: string): Metadata {
  const images = ["/" + locale + "/opengraph-image"];
  const shareTitle = title + " — " + SITE.name;
  return {
    title,
    description,
    alternates: localeAlternates(path, locale),
    openGraph: {
      title: shareTitle,
      description,
      url: localisedPath(path, locale),
      siteName: SITE.name,
      locale: locale === "de" ? "de_DE" : "en_US",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
