import type { ReactNode } from "react";
import { clsx } from "clsx";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
  /** Centres the block and its measure. Used by the full-width sections. */
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Use h1 only for the page title. */
  as?: "h1" | "h2";
}

export function SectionHeading({
  title,
  description,
  className,
  children,
  align = "left",
  tone = "light",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col",
        centered && "items-center text-center",
        className,
      )}
    >
      <Heading
        className={clsx(
          "section-title max-w-[24ch]",
          dark ? "text-white" : "text-ink",
          centered && "mx-auto",
        )}
      >
        {title}
      </Heading>

      {description && (
        <Reveal delay={0.08}>
          <p
            className={clsx(
              "measure mt-3 text-pretty text-body",
              /* `white/60` is 6.8:1 on the dark ground; `/50` would be 5.2:1
                 and is reserved for labels, not running prose. */
              dark ? "text-white/60" : "text-secondary",
              centered && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}

      {children}
    </div>
  );
}
