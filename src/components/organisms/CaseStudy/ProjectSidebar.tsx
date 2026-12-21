import { getTranslations } from "next-intl/server";
import { TECH } from "@/lib/tech-icons";
import type { Project } from "@/data/projects";
import { CaseStudyFact } from "./CaseStudyBlock";

export async function ProjectSidebar({ project }: { project: Project }) {
  const t = await getTranslations("caseStudy");
  const { team, duration, role, stack, stackExtras } = project;

  return (
    <aside className="min-w-0 border-t border-line-strong pt-6">
      <h2 className="content-title">{t("myRole")}</h2>
      <p className="mt-3 text-pretty text-body leading-[1.6] text-ink">{role}</p>
      {(team || duration) && (
        <dl className="mt-5">
          {team && <CaseStudyFact label={t("facts.team")} value={team} />}
          {duration && <CaseStudyFact label={t("facts.duration")} value={duration} />}
        </dl>
      )}
      <div className="mt-4 border-t border-line-strong pt-6">
        <h2 className="content-title">{t("stack")}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.map((tech) => {
            const { Icon, label } = TECH[tech];
            return (
              <li key={tech} className="inline-flex min-h-8 items-center gap-2 rounded-lg border border-line bg-card/80 px-3 text-caption">
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </li>
            );
          })}
        </ul>
        {stackExtras?.length ? (
          <p className="mt-4 text-pretty text-meta leading-relaxed text-ink">{stackExtras.join(" · ")}</p>
        ) : null}
      </div>
    </aside>
  );
}
