import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectChallenge, ProjectImage } from "@/data/projects";

/**
 * ProjectChallenges — alternating image/text pairs for hard engineering
 * problems, solutions, and optional folded trade-offs.
 */
export function ProjectChallenges({
  challenges,
  pairImages,
  tradeoffLabel,
}: {
  challenges: ProjectChallenge[];
  pairImages: ProjectImage[];
  tradeoffLabel: string;
}) {
  return (
    <div className="space-y-16 lg:space-y-24">
      {challenges.map((item, i) => {
        const image = pairImages[i];
        const reversed = i % 2 === 1;

        return (
          <Reveal
            key={item.challenge}
            className={cn(
              "grid items-center gap-8",
              image && "lg:grid-cols-2 lg:gap-14",
            )}
          >
            {image && (
              <div
                className={cn(
                  "overflow-hidden rounded-xl border border-line bg-subtle",
                  reversed ? "lg:order-2" : "lg:order-1",
                )}
              >
                <Image
                  src={image.src!}
                  alt={image.alt}
                  width={1920}
                  height={1080}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            )}

            <div
              className={cn(
                image && (reversed ? "lg:order-1" : "lg:order-2"),
              )}
            >
              <p className="text-pretty text-body leading-[1.7] text-ink">
                {item.challenge}
              </p>
              <p className="mt-4 border-l-2 border-line pl-5 text-pretty text-body leading-[1.7] text-secondary">
                {item.solution}
              </p>

              {item.tradeoff && (
                <details className="group/t mt-4 pl-5">
                  <summary className="cursor-pointer list-none text-sm text-muted transition-colors hover:text-secondary">
                    <span className="link-underline">{tradeoffLabel}</span>
                    <span className="ml-1.5 inline-block transition-transform duration-200 group-open/t:rotate-90">
                      ›
                    </span>
                  </summary>
                  <p className="mt-2 text-pretty text-sm leading-[1.65] text-muted">
                    {item.tradeoff}
                  </p>
                </details>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
