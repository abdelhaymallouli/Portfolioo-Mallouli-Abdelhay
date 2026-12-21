import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ArchiveProject } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { ProjectCover } from "./ProjectCover";

export function ProjectArchiveCard({ project, sizes, eager }: { project: ArchiveProject; sizes: string; eager: boolean }) {
  const t = useTranslations("caseStudy");
  const metadata = [project.year, ...project.categoryLabels.slice(0, 2)];

  return (
    <Link prefetch={false} href={`/projects/${project.slug}`} className="group block rounded-2xl focus-visible:outline-offset-4">
      <div className="relative aspect-video [content-visibility:auto] overflow-hidden rounded-2xl bg-surface-dark sm:rounded-3xl">
        <div aria-hidden="true" className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]">
          <ProjectCover eager={eager} project={project} sizes={sizes} />
        </div>
        {(project.status === "Live" || project.status === "In Development") && (
          <span className="absolute right-2 bottom-2 rounded-full border border-white/25 bg-black/85 px-2.5 py-1 text-xs font-medium text-white sm:right-3 sm:bottom-3">
            {t(project.status === "Live" ? "live" : "development")}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="content-title [overflow-wrap:anywhere]">{project.title}</h2>
          <p className="mt-1.5 max-w-[58ch] text-pretty text-body leading-relaxed text-ink/85">
            {project.tagline}
          </p>
          <p className="mt-2 text-caption text-muted">{metadata.join(" · ")}</p>
        </div>
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-primary group-hover:bg-primary group-focus-visible:bg-primary">
          <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
