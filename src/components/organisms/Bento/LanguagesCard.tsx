"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/components/atoms/Card";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import type { SpokenLanguage } from "@/data/career";

/** Bento card listing spoken languages and localized proficiency levels. */
export function LanguagesCard({ languages }: { languages: SpokenLanguage[] }) {
  const t = useTranslations("evidence");
  const tCareer = useTranslations("career");

  return (
    <Reveal delay={0.15} offset={16} className="md:col-span-1">
      <Card className="flex h-full flex-col border border-line bg-card p-8 shadow-subtle">
        <Eyebrow as="h3">{t("languages")}</Eyebrow>
        <ul className="mt-5 flex flex-col divide-y divide-line">
          {languages.map((lang) => (
            <li
              key={lang.id}
              className="flex justify-between py-2.5 first:pt-0 last:pb-0"
            >
              <span className="text-sm font-medium text-ink">
                {tCareer(`languages.${lang.id}.name`)}
              </span>
              <span className="font-mono text-xs text-muted">
                {tCareer(`languages.${lang.id}.level`)}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}
