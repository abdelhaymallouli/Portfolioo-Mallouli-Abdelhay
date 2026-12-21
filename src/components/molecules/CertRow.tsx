import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Certification } from "@/data/career";

/**
 * CertRow — a single certification entry.
 *
 * Renders as a link when `cert.href` is set, plain span otherwise.
 *
 * The `showArrow` prop controls whether the ArrowUpRight icon appears on
 * hover — the dialog shows it; the compact Bento card omits it to save space.
 */
export function CertRow({
  cert,
  showArrow = false,
  className,
}: {
  cert: Certification;
  showArrow?: boolean;
  className?: string;
}) {
  const body = (
    <>
      {cert.issuer === "Udemy" && (
        <svg viewBox="0 0 32 36" aria-hidden="true" className="mt-0.5 mr-1 size-8 shrink-0 rounded-lg bg-violet-50 p-1.5">
          <path fill="#a435f0" d="M3 7 16 0l13 7v6L16 6 3 13Z" />
          <path fill="currentColor" d="M5 14h6v10a5 5 0 0 0 10 0V14h6v10a11 11 0 0 1-22 0Z" />
        </svg>
      )}
      <span className="min-w-0 flex-1 sm:pr-3">
        <span className="block text-sm font-medium text-ink">{cert.title}</span>
        <span className="mt-0.5 block text-xs text-muted">{cert.issuer}<span className="sm:hidden"> · {cert.date}</span></span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span className="hidden font-mono text-xs text-muted sm:inline">{cert.date}</span>
        {showArrow && cert.href && (
          <ArrowUpRight
            className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover/cert:-translate-y-0.5 group-hover/cert:translate-x-0.5 group-hover/cert:text-ink"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  const linkClass = cn(
    "flex items-start justify-between gap-2 py-3.5",
    "transition-colors hover:text-accent",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    className,
  );

  return cert.href ? (
    <a
      href={cert.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/cert", linkClass)}
    >
      {body}
    </a>
  ) : (
    <span className={cn("flex", linkClass)}>{body}</span>
  );
}
