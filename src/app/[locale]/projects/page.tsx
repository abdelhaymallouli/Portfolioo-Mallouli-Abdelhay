import type { Metadata } from "next";
import { getArchiveProjects } from "@/data/projects";
import { ProjectGrid } from "@/components/organisms/ProjectGrid";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/atoms/Container";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/pageMetadata";
import { SITE } from "@/data/content";
import { localisedPath, routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });

  return pageMetadata("/projects", locale, t("metaTitle"), t("metaDescription"));
}

/** /projects — searchable archive. */
export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("projects");
  const projects = getArchiveProjects(locale);

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t("title"),
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              url: SITE.url + localisedPath("/projects/" + project.slug, locale),
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader className="pt-20 sm:pt-24 md:pt-28">
        <Link prefetch={false} href="/#work" className="group inline-flex min-h-11 items-center gap-2 text-meta text-ink">
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
          <span className="link-underline">{t("back")}</span>
        </Link>
        <ProjectGrid projects={projects} />
      </PageHeader>
    </PageShell>
  );
}
