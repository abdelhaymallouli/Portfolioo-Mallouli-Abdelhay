import type { CSSProperties } from "react";
import { TECH, type TechMeta } from "@/lib/tech-icons";

const technologies = Object.values(TECH);

export function Technology({
  label,
  tech = technologies.find(item => item.label === label),
}: { label: string; tech?: TechMeta }) {
  return (
    <span className="group/tech inline-flex items-center gap-2">
      {tech && (
        <span style={{ "--brand": tech.brand } as CSSProperties}
          className="shrink-0 text-ink/90 motion-safe:transition-colors motion-safe:duration-200 group-hover/tech:text-[color:var(--brand)]">
          <tech.Icon className="size-5" aria-hidden="true" />
        </span>
      )}
      {label}
    </span>
  );
}
