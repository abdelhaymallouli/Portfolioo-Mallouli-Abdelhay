import { getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";
import type { SpokenLanguage } from "@/data/career";

export async function LanguagesCard({ languages }: { languages: SpokenLanguage[] }) {
  const t = await getTranslations("evidence");
  const career = await getTranslations("career");

  return (
    <details className="group">
      <summary className="relative grid cursor-pointer list-none items-center gap-1.5 py-5 md:grid-cols-[23%_1fr] md:gap-5 [&::-webkit-details-marker]:hidden">
        <span className="text-base font-semibold tracking-tight sm:text-lg">{t("languages")}</span>
        <span className="pr-8 text-meta leading-6 text-ink group-open:hidden">
          {languages.map(({id}) => career(`languages.${id}.name`)).join("  ·  ")}
        </span>
        <ChevronDown aria-hidden="true" className="absolute top-4 right-0 size-8 rounded-full border border-line-strong p-1.5 group-open:rotate-180 group-hover:bg-primary motion-safe:transition" />
      </summary>
      <dl className="grid gap-y-3 pb-5 text-meta sm:grid-cols-2 md:ml-[calc(23%+1.25rem)] lg:grid-cols-4">
        {languages.map(({id}) => (
          <div key={id} className="flex flex-wrap justify-between gap-x-4 sm:block">
            <dt className="font-medium">{career(`languages.${id}.name`)}</dt>
            <dd className="text-caption text-secondary">{career(`languages.${id}.level`)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
