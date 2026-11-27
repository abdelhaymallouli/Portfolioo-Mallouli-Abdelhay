import { getTranslations } from "next-intl/server";
import { Card } from "@/components/atoms/Card";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Marquee } from "@/components/molecules/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { TECH, type TechKey } from "@/lib/tech-icons";

/** Bento card rendering the core technology stack on an infinite marquee. */
export async function CoreStackCard({ stack }: { stack: TechKey[] }) {
  const t = await getTranslations("evidence");

  return (
    <Reveal delay={0.25} offset={16} className="md:col-span-2">
      <Card className="relative flex min-h-[120px] flex-col justify-center overflow-hidden border border-line bg-card p-8 shadow-subtle">
        <Eyebrow as="h4" className="mb-4">
          {t("coreStack")}
        </Eyebrow>

        <Marquee duration="40s" label={t("coreStack")}>
          {stack.map((key) => {
            const { Icon, label } = TECH[key];
            return (
              <div
                key={key}
                className="flex shrink-0 cursor-default select-none items-center gap-2.5 pr-8 text-muted transition-colors duration-200 hover:text-ink"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="whitespace-nowrap text-sm font-semibold tracking-tight">
                  {label}
                </span>
              </div>
            );
          })}
        </Marquee>
      </Card>
    </Reveal>
  );
}
