import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Milestone } from "@/utils/career";

export function JourneyCard({
  milestone,
  active,
  onOpen,
}: {
  milestone: Milestone;
  active: boolean;
  onOpen: (milestone: Milestone) => void;
}) {
  const t = useTranslations("journey");
  if (milestone.kind === "Outlook") {
    return (
      <li className="relative pl-8 sm:pl-12">
        <span aria-hidden="true" className="absolute top-6 left-1 z-10 size-2 rounded-full bg-primary">
          <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" />
        </span>
        <div className="border-t border-line-strong pt-5 pb-1">
          <h3 className="text-base font-semibold tracking-tight sm:text-lg">{milestone.title}</h3>
          <p className="mt-1.5 text-meta text-secondary">{milestone.detail}</p>
        </div>
      </li>
    );
  }

  return (
    <li className="group relative pl-8 sm:pl-12">
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[1.3rem] sm:top-[1.65rem] left-0 z-10 size-4 rounded-full border-4 border-subtle transition-colors",
          active ? "bg-primary ring-1 ring-primary" : "bg-muted/60 group-hover:bg-ink",
        )}
      />
      <div className="relative border-t border-line-strong py-4 pr-12 sm:py-5 sm:pr-14">
        <h3 className={cn("text-balance text-base leading-snug tracking-tight sm:text-lg motion-safe:transition-colors", active ? "font-bold text-black" : "font-semibold text-ink")}>
          {milestone.title}
        </h3>
        {milestone.meta && <p className="mt-1 text-meta leading-6 text-ink">{milestone.meta}</p>}
        <p className="mt-1 text-meta text-muted">
          {t(`kind.${milestone.kind}`)} · {milestone.period}
        </p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => onOpen(milestone)}
          className="absolute inset-0 cursor-pointer rounded-lg"
        >
          <span className="sr-only">{t("seeMore")} — {milestone.title}</span>
          <span className={cn(
            "absolute top-3 right-0 sm:top-4 grid size-10 place-items-center rounded-full border transition-colors group-hover:border-primary group-hover:bg-primary group-focus-within:bg-primary",
            active ? "border-primary bg-primary" : "border-line-strong",
          )}>
            <Plus className="size-4 text-ink transition-transform duration-300 ease-out motion-safe:group-hover:rotate-180" aria-hidden="true" />
          </span>
        </button>
      </div>
    </li>
  );
}
