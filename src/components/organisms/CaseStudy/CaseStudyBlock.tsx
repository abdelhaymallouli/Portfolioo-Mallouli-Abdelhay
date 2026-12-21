import type { ReactNode } from "react";

export function CaseStudyBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 content-title text-ink">{title}</h2>
      <div className="space-y-5 text-pretty text-body leading-[1.75] text-ink">{children}</div>
    </section>
  );
}

export function CaseStudyFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-5 border-t border-line-strong py-3.5">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className="text-right text-meta font-medium text-ink">{value}</dd>
    </div>
  );
}
