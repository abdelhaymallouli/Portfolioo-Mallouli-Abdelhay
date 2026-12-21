import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import styles from "./ProjectShowcaseCard.module.css";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";

export async function ProjectShowcaseCard({
  project,
  className,
  sizes,
}: {
  project: Project;
  className?: string;
  sizes: string;
}) {
  const t = await getTranslations("showcase");

  const status = await getTranslations("caseStudy");
  return (
    <Link prefetch={false}
      href={`/projects/${project.slug}`}
      className={cn(styles.card, "group relative block rounded-3xl focus-visible:outline-offset-4", className)}
    >
      <div aria-hidden="true" className="relative [content-visibility:auto] h-[var(--tile)] overflow-hidden rounded-2xl bg-surface-dark sm:rounded-3xl">
        <div className="absolute inset-0 transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]">
          <ProjectCover project={project} sizes={sizes} format="showcase" />
        </div>
      </div>
      {project.status === "In Development" && (
        <span className={cn(styles.badge, "absolute rounded-full border border-white/25 bg-black/85 px-3 py-1.5 text-xs text-white")}>
          {status("development")}
        </span>
      )}
      <div className={styles.caption}>
        <h3 className="text-xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{project.title}</h3>
        <p className="mt-2 max-w-md text-pretty text-body leading-relaxed opacity-85">{project.tagline}</p>
        <span className={styles.action}>{t("viewProject")}</span>
      </div>
      <ArrowUpRight aria-hidden="true" className={cn(styles.arrow, "absolute size-10 rounded-full border p-2.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5")} />
    </Link>
  );
}
