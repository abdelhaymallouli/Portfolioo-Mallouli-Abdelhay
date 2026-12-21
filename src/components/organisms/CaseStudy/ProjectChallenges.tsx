import { Plus } from "lucide-react";
import type { ProjectChallenge } from "@/data/projects";

export function ProjectChallenges({ challenges, tradeoffLabel }: {
  challenges: ProjectChallenge[];
  tradeoffLabel: string;
}) {
  return (
    <div className="divide-y divide-line-strong border-y border-line-strong">
      {challenges.map((item, i) => (
        <details open={challenges.length === 1} key={item.title} className="group">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="flex-1 text-base font-medium leading-snug tracking-tight sm:text-lg">{item.title}</h3>
            <span className="grid size-8 place-items-center rounded-full border border-line-strong transition-colors group-open:border-primary group-open:bg-primary group-hover:bg-white">
              <Plus aria-hidden="true" className="size-4 transition-transform group-open:rotate-45" />
            </span>
          </summary>
          <div className="space-y-4 pb-6 text-body leading-relaxed sm:pl-8">
            <p className="font-medium">{item.challenge}</p>
            <p>{item.solution}</p>
            {item.tradeoff && (
              <div className="rounded-xl bg-white/70 p-4">
                <p className="mb-1 text-body font-medium text-ink">{tradeoffLabel}</p>
                <p>{item.tradeoff}</p>
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
