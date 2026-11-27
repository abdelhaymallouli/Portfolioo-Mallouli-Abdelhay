import type { Metadata } from "next";
import Image from "next/image";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { localeAlternates, localisedPath, routing } from "@/i18n/routing";
import { SiGithub } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { ButtonLink } from "@/components/atoms/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import {
  CaseStudyBlock,
  CaseStudyFact,
} from "@/components/organisms/CaseStudy/CaseStudyBlock";
import { ProjectSidebar } from "@/components/organisms/CaseStudy/ProjectSidebar";
import { ProjectChallenges } from "@/components/organisms/CaseStudy/ProjectChallenges";
import { ProjectMetrics } from "@/components/organisms/CaseStudy/ProjectMetrics";
import {
  getLocalizedProjectBySlug,
  getLocalizedProjects,
  VISIBLE_PROJECTS,
  type ProjectImage,
} from "@/data/projects";

const Gallery = dynamic(() =>
  import("@/components/molecules/Gallery").then((mod) => mod.Gallery),
);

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

  const cover = project.cover?.src;

  return {
    title: project.title,
    description: project.tagline,
    alternates: localeAlternates(`/projects/${slug}`, locale),
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: localisedPath(`/projects/${slug}`, locale),
      type: "article",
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
 * /projects/[slug] — case study composition page.
 */
export default async function ProjectCaseStudy({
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

  const live =
    project.links?.live && project.links.live !== "#" ? project.links.live : null;
  const source =
    project.links?.source && project.links.source !== "#"
      ? project.links.source
      : null;

  const cover = project.cover?.src ? project.cover : null;
  const gallery = (project.gallery ?? []).filter((image) => image.src);

  const challenges = project.challenges ?? [];
  const pairImages: ProjectImage[] = gallery.slice(0, challenges.length);
  const restImages: ProjectImage[] = gallery.slice(challenges.length);

  const hasIntro = Boolean(project.problem || project.solution);
  const metrics = project.metrics ?? [];

  const facts = [
    { label: t("facts.role"), value: project.role },
    { label: t("facts.team"), value: project.team },
    { label: t("facts.year"), value: project.year },
    { label: t("facts.duration"), value: project.duration },
    { label: t("facts.status"), value: project.status },
  ].filter((fact): fact is { label: string; value: string } =>
    Boolean(fact.value),
  );

  return (
    <PageShell>
      <PageHeader>
        {/* ---------------- 1. Title block ---------------- */}
        <Reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="link-underline">{t("allProjects")}</span>
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-10 max-w-[20ch] text-balance text-display-md font-medium leading-[1.08] tracking-[-0.035em] text-ink sm:text-display-lg lg:text-display-xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-[46rem] text-pretty text-lg leading-[1.6] text-secondary">
            {project.tagline}
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
            {facts.map((fact) => (
              <CaseStudyFact
                key={fact.label}
                label={fact.label}
                value={fact.value}
              />
            ))}
          </dl>

          {(live || source) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {live && (
                <ButtonLink href={live} size="md">
                  {t("visitSite")}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              )}
              {source && (
                <ButtonLink href={source} variant="secondary" size="md">
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  {t("sourceCode")}
                </ButtonLink>
              )}
            </div>
          )}
        </Reveal>

        {/* ---------------- 2. Cover image ---------------- */}
        {cover && (
          <Reveal delay={0.1} className="mt-16">
            <div className="overflow-hidden rounded-xl border border-line bg-subtle">
              <Image
                src={cover.src!}
                alt={cover.alt}
                width={1920}
                height={1080}
                sizes="(min-width: 1280px) 1152px, (min-width: 1024px) 90vw, 100vw"
                priority
                className="h-auto w-full"
              />
            </div>
            {cover.caption && (
              <p className="mt-3 text-pretty text-sm leading-[1.6] text-muted">
                {cover.caption}
              </p>
            )}
          </Reveal>
        )}

        <div className="mt-24 space-y-20">
          {/* ---------------- 3. Overview + sidebar ---------------- */}
          <CaseStudyBlock title={t("overview")} prose={false}>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <Reveal>
                  <p className="text-pretty text-body leading-[1.7] text-secondary">
                    {project.summary}
                  </p>
                </Reveal>

                {project.highlights && project.highlights.length > 0 && (
                  <RevealGroup as="ul" className="mt-8 space-y-4">
                    {project.highlights.map((item) => (
                      <RevealItem as="li" key={item} className="flex gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted"
                          aria-hidden="true"
                        />
                        <span className="text-pretty text-body leading-[1.7] text-secondary">
                          {item}
                        </span>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                )}
              </div>

              <ProjectSidebar
                stack={project.stack}
                stackExtras={project.stackExtras}
                role={project.role}
                liveUrl={live}
                sourceUrl={source}
                labels={{
                  stack: t("stack"),
                  myRole: t("myRole"),
                  links: t("links"),
                  liveSite: t("liveSite"),
                  sourceCode: t("sourceCode"),
                }}
              />
            </div>
          </CaseStudyBlock>

          {/* ---------------- 4. Problem → Solution ---------------- */}
          {hasIntro && (
            <CaseStudyBlock
              title={project.problem ? t("problem") : t("approach")}
            >
              <div className="space-y-10">
                {project.problem && (
                  <Reveal>
                    <p className="text-pretty text-body leading-[1.7] text-secondary">
                      {project.problem}
                    </p>
                  </Reveal>
                )}

                {project.solution && (
                  <Reveal delay={0.05}>
                    {project.problem && (
                      <h3 className="text-body font-medium text-ink">
                        {t("approach")}
                      </h3>
                    )}
                    <p
                      className={cn(
                        "text-pretty text-body leading-[1.7] text-secondary",
                        project.problem && "mt-3",
                      )}
                    >
                      {project.solution}
                    </p>
                  </Reveal>
                )}
              </div>
            </CaseStudyBlock>
          )}

          {challenges.length > 0 && (
            <CaseStudyBlock title={t("whatWasHard")} prose={false}>
              <ProjectChallenges
                challenges={challenges}
                pairImages={pairImages}
                tradeoffLabel={t("tradeoff")}
              />
            </CaseStudyBlock>
          )}

          {/* ---------------- 5. Gallery — slideshow ---------------- */}
          {restImages.length > 0 && (
            <CaseStudyBlock title={t("moreScreens")} prose={false}>
              <Gallery images={restImages} />
            </CaseStudyBlock>
          )}

          {/* ---------------- 6. Results ---------------- */}
          {metrics.length > 0 && (
            <CaseStudyBlock title={t("results")} prose={false}>
              <ProjectMetrics metrics={metrics} />
            </CaseStudyBlock>
          )}
        </div>

        {/* ---------------- 7. Next project ---------------- */}
        <Reveal className="mt-24 border-t border-line pt-12">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <span className="min-w-0">
              <Eyebrow as="span">{t("nextProject")}</Eyebrow>
              <span className="mt-4 flex items-center gap-4">
                <span className="text-title font-medium tracking-[-0.025em] text-ink sm:text-display-sm">
                  {next.title}
                </span>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-ink"
                  aria-hidden="true"
                />
              </span>
            </span>

            {next.cover?.src && (
              <span className="hidden w-40 shrink-0 overflow-hidden rounded-lg border border-line bg-subtle sm:block">
                <Image
                  src={next.cover.src}
                  alt=""
                  width={640}
                  height={400}
                  sizes="160px"
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
            )}
          </Link>
        </Reveal>
      </PageHeader>
    </PageShell>
  );
}
