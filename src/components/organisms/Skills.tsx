import { SKILL_GROUPS } from "@/data/skills";
import { SkillRow } from "./Bento/CoreStackCard";

export function Skills() {
  return (
    <div className="divide-y divide-line-strong border-b border-line-strong">
      {SKILL_GROUPS.map((group) => <SkillRow key={group.id} group={group} />)}
    </div>
  );
}
