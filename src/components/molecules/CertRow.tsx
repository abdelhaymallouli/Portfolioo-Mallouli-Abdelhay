import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Certification } from "@/data/career";

/**
 * CertRow — a single certification entry.
 *
 * Renders as a link when `cert.href` is set, plain span otherwise.
 * Used in both the Bento card preview and the CertificationsDialog full list.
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
      <span className="min-w-0 flex-1 pr-3">
        <span className="block text-sm font-medium text-ink">{cert.title}</span>
        <span className="mt-0.5 block text-xs text-muted">{cert.issuer}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span className="font-mono text-xs text-muted">{cert.date}</span>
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
