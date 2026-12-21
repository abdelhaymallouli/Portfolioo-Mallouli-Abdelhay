import { SITE } from "@/data/content";
import type { Metadata } from "next";
import { ProjectCover } from "@/components/molecules/ProjectCover";
import { ProjectHero } from "@/components/organisms/CaseStudy/ProjectHero";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { localeAlternates, localisedPath, routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/atoms/Container";
import { CaseStudyBlock } from "@/components/organisms/CaseStudy/CaseStudyBlock";
import { ProjectChallenges } from "@/components/organisms/CaseStudy/ProjectChallenges";
import { RepositoryDiagram } from "@/components/organisms/CaseStudy/RepositoryDiagram";
import { ProjectSidebar } from "@/components/organisms/CaseStudy/ProjectSidebar";
import {
  getLocalizedProjectBySlug,
  getLocalizedProjects,
  VISIBLE_PROJECTS,
} from "@/data/projects";

/** Every project in every locale — the cross product, not just the slugs. */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    VISIBLE_PROJECTS.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getLocalizedProjectBySlug(slug, locale);

  if (!project) {
    const t = await getTranslations({ locale, namespace: "caseStudy" });
    return { title: t("notFound") };
  }

  const cover = project.cover?.src ?? project.gallery?.[0]?.src;

  return {
    title: project.title,
    description: project.tagline,
    alternates: localeAlternates(`/projects/${slug}`, locale),
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: localisedPath(`/projects/${slug}`, locale),
      type: "article",
      siteName: SITE.name,
      locale: locale === "de" ? "de_DE" : "en_US",
      images: cover
        ? [{ url: cover, alt: project.cover?.alt ?? project.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images: cover ? [cover] : undefined,
    },
  };
}

/**
 * /projects/[slug] — project details.
 */
export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("caseStudy");
  const localizedProjects = getLocalizedProjects(locale);
  const index = localizedProjects.findIndex((p) => p.slug === slug);

  if (index === -1) notFound();

  const project = localizedProjects[index];
  const next = localizedProjects[(index + 1) % localizedProjects.length];

  return (
    <PageShell darkHero>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": project.links?.source ? "SoftwareSourceCode" : "CreativeWork",
            name: project.title,
            description: project.tagline,
            inLanguage: locale,
            url: SITE.url + localisedPath("/projects/" + project.slug, locale),
            author: { "@id": SITE.url + "/#person" },
            codeRepository: project.links?.source,
            image: project.cover?.src ? SITE.url + project.cover.src : undefined,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectHero projects={localizedProjects} index={index} />
      <Container className="pt-10 pb-16 max-sm:px-6 sm:pt-14 lg:px-16 lg:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 xl:gap-24">
          <div className="min-w-0 space-y-10 lg:col-start-2 lg:row-start-1 lg:space-y-12">
            <CaseStudyBlock title={t("overview")}>
              <p>{project.summary}</p>
            </CaseStudyBlock>
            {!!project.highlights?.length && (
              <section>
                <h2 className="content-title">
                  {t("features")}
                </h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-baseline gap-4 py-4 text-pretty text-body leading-relaxed">
                      <span aria-hidden="true" className="size-1.5 shrink-0 self-start mt-2 rounded-full bg-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {!!project.architecture?.length && (
              <CaseStudyBlock title={t("flow")}>
                <ol className="space-y-5">
                  {project.architecture.map(({ layer, detail }, index) => (
                    <li key={layer} className="grid grid-cols-[2rem_1fr] gap-x-2">
                      <span aria-hidden="true" className="pt-1 font-mono text-caption text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-semibold">{layer}</h3>
                        <p className="max-w-[65ch] text-pretty text-ink">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CaseStudyBlock>
            )}
            {project.repositoryDiagram && project.links?.source && (
              <RepositoryDiagram source={project.links.source} />
            )}
            {!!project.challenges?.length && (
              <section>
                <h2 className="mb-5 content-title">{t("decisions")}</h2>
                <ProjectChallenges challenges={project.challenges} tradeoffLabel={t("tradeoff")} />
              </section>
            )}
          </div>
          <div className="min-w-0 lg:sticky lg:top-28 [@media(max-height:650px)]:static lg:col-start-1 lg:row-start-1">
            <ProjectSidebar project={project} />
          </div>
        </div>

        {next && next.slug !== project.slug && (
          <Link prefetch={false}
            href={`/projects/${next.slug}`}
            className="group mt-14 flex items-center gap-5 border-t border-line-strong pt-8 sm:mt-20 sm:gap-8"
          >
            {next.cover?.src && (
              <div aria-hidden="true" className="relative hidden aspect-video w-56 shrink-0 overflow-hidden rounded-xl sm:block">
                <ProjectCover project={next} sizes="224px" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h2 className="content-title">{next.title}</h2>
              <p className="mt-1.5 text-meta text-muted">{t("nextProject")}</p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-primary group-hover:bg-primary">
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        )}
      </Container>
    </PageShell>
  );
}
