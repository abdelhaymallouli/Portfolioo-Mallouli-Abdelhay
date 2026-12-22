import { getTranslations } from "next-intl/server";
import { Technology } from "@/components/atoms/Technology";
import { SKILLS, type SkillGroup } from "@/data/skills";

export async function SkillRow({ group }: { group: SkillGroup }) {
  const t = await getTranslations("skills");
  return (
    <div className="grid items-center gap-3 py-5 md:grid-cols-[23%_1fr] md:gap-5">
      <h3 className="text-base font-semibold tracking-tight sm:text-lg">{t(group.id)}</h3>
      <ul className="grid grid-cols-2 items-center gap-x-3 gap-y-3 text-meta leading-6 min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:gap-x-7">
        {group.items.map(key => {
          const skill = SKILLS[key];
          const label = key === "hexagonal" ? t("hexagonal") : skill.label;
          return (
            <li key={key} className={key === "hexagonal" ? "col-span-full flex" : "flex"}>
              <Technology label={label} tech={skill} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
