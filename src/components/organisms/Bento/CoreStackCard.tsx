import { getTranslations } from "next-intl/server";
import { Technology } from "@/components/atoms/Technology";
import type { SkillGroup } from "@/data/skills";
import { TECH } from "@/lib/tech-icons";

export async function SkillRow({ group }: { group: SkillGroup }) {
  const t = await getTranslations("skills");
  const labels = [...group.tools.map(key => TECH[key].label), ...group.concepts];
  return (
    <div className="grid items-center gap-3 py-5 md:grid-cols-[23%_1fr] md:gap-5">
      <h3 className="text-base font-semibold tracking-tight sm:text-lg">{t(group.id)}</h3>
      <ul className="grid grid-cols-2 items-center [overflow-wrap:anywhere] gap-x-3 gap-y-3 text-meta leading-6 text-ink min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:gap-x-7">
        {labels.map(label => (
          <li key={label} className="flex items-center"><Technology label={label} /></li>
        ))}
        {group.learning && (
          <li className="col-span-full flex items-center gap-2 text-meta text-muted lg:ml-auto">
            <span className="size-1.5 shrink-0 rounded-full bg-primary ring-1 ring-ink/50" aria-hidden="true" />
            {t("learning", { topics: group.learning.join(" & ") })}
          </li>
        )}
      </ul>
    </div>
  );
}
