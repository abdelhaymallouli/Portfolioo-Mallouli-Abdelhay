import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

/**
 * CaseStudyBlock — consistent section wrapper down the case study page.
 * Text sets itself to the reading measure via `prose`; full-width media opts out.
 */
export function CaseStudyBlock({
  title,
  children,
  prose = true,
}: {
  title: string;
  children: ReactNode;
  prose?: boolean;
}) {
  return (
    <section className="border-t border-line pt-12">
      <Reveal>
        <Eyebrow as="h2">{title}</Eyebrow>
      </Reveal>
      <div className={cn("mt-8", prose && "max-w-[46rem]")}>{children}</div>
    </section>
  );
}

/** One label/value pair in the header's quick-facts row. */
export function CaseStudyFact({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="font-mono text-micro uppercase tracking-[0.12em] text-muted">
        {label}
      </dt>
      <dd className="mt-1.5 text-pretty text-sm font-medium leading-[1.5] text-ink">
        {value}
      </dd>
    </div>
  );
}

/** A bordered card in the overview sidebar. */
export function SidebarBox({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <Eyebrow size="xs">{label}</Eyebrow>
      <div className="mt-3">{children}</div>
    </div>
  );
}
