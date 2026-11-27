import { getTranslations } from "next-intl/server";
import { Card } from "@/components/atoms/Card";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import type { Stat } from "@/data/content";

/** Lead metric card with subtle SVG grid backdrop. */
export async function LeadStatCard({ stat }: { stat: Stat }) {
  const t = await getTranslations("evidence");

  return (
    <Reveal className="h-full" offset={16}>
      <Card className="group relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden border border-line bg-card p-8 shadow-subtle">
        <div className="pointer-events-none absolute inset-0 opacity-15 transition-opacity duration-500 group-hover:opacity-25">
          <svg
            width="100%"
            height="100%"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full object-cover"
          >
            <defs>
              <pattern
                id="grid"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 30 0 L 0 0 0 30"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-line-strong"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="z-10 flex flex-col gap-4">
          <span className="flex text-8xl font-bold tracking-tight text-ink">
            <Counter
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
            />
          </span>
          <span className="text-lg font-semibold tracking-tight text-ink">
            {t(`stats.${stat.id}.label`)}
          </span>
        </div>

        <div className="z-10">
          <span className="block text-sm leading-relaxed text-secondary">
            {t(`stats.${stat.id}.note`)}
          </span>
        </div>
      </Card>
    </Reveal>
  );
}

/** Supporting numeric metric card. */
export async function SupportingStatCard({
  stat,
  delay = 0.05,
}: {
  stat: Stat;
  delay?: number;
}) {
  const t = await getTranslations("evidence");

  return (
    <Reveal delay={delay} offset={16}>
      <Card className="group flex h-full min-h-[240px] flex-col justify-between border border-line bg-card p-8 shadow-subtle">
        <div>
          <span className="block text-5xl font-bold tracking-tight text-ink">
            <Counter
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
          </span>
          <p className="mt-3 text-base font-semibold text-ink">
            {t(`stats.${stat.id}.label`)}
          </p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-secondary">
          {t(`stats.${stat.id}.note`)}
        </p>
      </Card>
    </Reveal>
  );
}
