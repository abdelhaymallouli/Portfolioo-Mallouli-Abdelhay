import { Counter } from "@/components/motion/Counter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import type { ProjectMetric } from "@/data/projects";

/**
 * ProjectMetrics — grid of animated numeric results for a case study.
 */
export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <RevealGroup
      as="dl"
      className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      {metrics.map((metric) => (
        <RevealItem key={metric.label}>
          <dt className="sr-only">{metric.label}</dt>
          <dd>
            <Counter
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
              className="block text-display-sm font-medium tracking-[-0.03em] text-ink"
            />
            <p className="mt-2 text-body font-medium text-ink">
              {metric.label}
            </p>
            {metric.note && (
              <p className="mt-1.5 text-pretty text-sm leading-[1.6] text-muted">
                {metric.note}
              </p>
            )}
          </dd>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
