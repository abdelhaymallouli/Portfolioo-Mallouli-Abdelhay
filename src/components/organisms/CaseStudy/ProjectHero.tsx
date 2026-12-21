import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SiGithub } from "@/lib/icons";
import type { Project, ProjectImage } from "@/data/projects";
import { Container } from "@/components/atoms/Container";
import { HeroBackdrop } from "@/components/atoms/HeroBackdrop";
import { ButtonLink } from "@/components/atoms/Button";
import { ScreenPreview } from "@/components/molecules/ScreenPreview";
import type { Screen } from "@/components/molecules/Gallery";

const navControl = "grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-primary hover:bg-primary hover:text-ink focus-visible:outline-white";

/** Keep gallery captions when the cover also appears in the screenshot list. */
function getScreens(project: Project, loginLabel: string) {
  const { poster, cover, gallery = [] } = project;
  const candidates: ProjectImage[] = [
    ...(poster?.screen ? gallery : cover ? [cover, ...gallery] : gallery),
    ...(poster?.screen ? [{ src: poster.screen, alt: loginLabel }] : []),
    ...(poster?.inset ? [{ src: poster.inset, alt: project.title }] : []),
  ];
  return candidates.filter((image, index): image is Screen =>
    !!image.src && candidates.findIndex((candidate) => candidate.src === image.src) === index,
  );
}

export async function ProjectHero({ projects, index }: { projects: Project[]; index: number }) {
  const t = await getTranslations("caseStudy");
  const project = projects[index];
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const { title, poster, links, year } = project;
  const [name, subtitle] = title.split(" — ");
  const screens = getScreens(project, t("signIn", { title: name }));
  const accent = poster?.accent ?? "#00d4ff";

  return (
    <header className="p-2">
      <div className="relative isolate overflow-hidden rounded-3xl bg-surface-dark text-white">
        <HeroBackdrop />
        <div
          aria-hidden="true"
          className="absolute -right-[20%] -bottom-[35%] h-[90%] w-[120%] opacity-45 lg:-right-[10%] lg:-bottom-[30%] lg:h-[115%] lg:w-[78%]"
          style={{ background: `radial-gradient(ellipse closest-side, ${accent}, transparent)` }}
        />
        <Container className="relative pt-24 pb-7 sm:pt-28 sm:pb-10 lg:px-14 xl:px-16">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
            <Link prefetch={false} href="/projects" className="group flex min-h-11 items-center gap-2 text-caption text-white/80 transition-colors hover:text-white">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              {t("allProjects")}
            </Link>
            {projects.length > 1 && (
              <div className="flex items-center gap-2">
                <span className="mr-2 font-mono text-xs max-[410px]:hidden text-white/65">
                  <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
                </span>
                <Link prefetch={false} href={`/projects/${previous.slug}`} aria-label={t("previousProject")} title={previous.title} className={navControl}>
                  <ArrowLeft className="size-4" />
                </Link>
                <Link prefetch={false} href={`/projects/${next.slug}`} aria-label={t("nextProject")} title={next.title} className={navControl}>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </div>

          <div className="mt-6 grid items-center gap-6 sm:mt-8 sm:gap-8 lg:mt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:pb-10">
              <h1 className="text-balance text-[clamp(1.75rem,7vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] [overflow-wrap:anywhere] lg:text-[clamp(2rem,3.45vw,3.375rem)]">
                {name}
                {subtitle && <span className="mt-2 block text-[0.58em] font-normal tracking-tight text-white/65">{subtitle}</span>}
              </h1>
              <p className="mt-5 max-w-[45ch] text-pretty text-body leading-[1.7] text-white/75">
                {project.tagline}
              </p>
              <p className="mt-3 text-meta text-white/70">
                {t(project.repositoryDiagram ? "console" : project.categories.includes("Website") ? "website" : "application")} · {year}
                {project.status === "In Development" && ` · ${t("development")}`}
              </p>
              {links && (
                <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:[&>a]:grow max-[400px]:[&>a]:basis-full">
                  {links.live && links.live !== "#" && (
                    <ButtonLink href={links.live}>
                      {t("visitSite")}
                      <ArrowUpRight className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden="true" />
                    </ButtonLink>
                  )}
                  {links.source && links.source !== "#" && (
                    <ButtonLink href={links.source} variant="secondary" className="border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10">
                      <SiGithub className="size-4" aria-hidden="true" />
                      {t("sourceCode")}
                    </ButtonLink>
                  )}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <ScreenPreview key={project.slug} screens={screens} title={title} />
              {project.repositoryDiagram && <p className="mt-3 text-caption text-white/70">{t("sample")}</p>}
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
