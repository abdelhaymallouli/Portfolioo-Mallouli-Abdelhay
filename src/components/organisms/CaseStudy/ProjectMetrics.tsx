import { Counter } from "@/components/motion/Counter";
import type { ProjectMetric } from "@/data/projects";

/** Lead with the key figures and keep the methodology one click away. */
export function ProjectMetrics({ metrics, label }: { metrics: ProjectMetric[]; label: string }) {
  return (
    <section aria-label={label} className="overflow-hidden rounded-2xl bg-surface-dark text-white">
      <dl className="grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-3">
        {metrics.map(({ value, suffix, prefix, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-2 bg-surface-dark p-4 sm:p-5">
            <dt className="text-pretty text-caption text-white/75 [overflow-wrap:anywhere]">{label}</dt>
            <dd>
              <Counter value={value} prefix={prefix} suffix={suffix} className="text-2xl font-medium tracking-tight sm:text-title" />
            </dd>
          </div>
        ))}
      </dl>
      {metrics.some((metric) => metric.note) && (
        <details className="group border-t border-white/15 px-5 sm:px-6">
          <summary className="flex cursor-pointer items-center justify-between py-4 text-meta font-medium">
            {label}
            <span aria-hidden="true" className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
          </summary>
          <dl className="grid gap-x-8 gap-y-5 pb-6 text-meta sm:grid-cols-2 lg:grid-cols-3">
            {metrics.filter((metric) => metric.note).map((metric) => (
              <div key={metric.label}>
                <dt className="font-medium">{metric.label}</dt>
                <dd className="mt-1 text-pretty text-white/70">{metric.note}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </section>
  );
}
