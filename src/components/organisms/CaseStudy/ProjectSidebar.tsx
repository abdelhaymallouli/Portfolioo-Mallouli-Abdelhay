import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TECH, type TechKey } from "@/lib/tech-icons";
import { SidebarBox } from "./CaseStudyBlock";

/**
 * ProjectSidebar — displays the project's stack, role, and external links.
 */
export function ProjectSidebar({
  stack,
  stackExtras,
  role,
  liveUrl,
  sourceUrl,
  labels,
}: {
  stack: TechKey[];
  stackExtras?: string[];
  role?: string;
  liveUrl: string | null;
  sourceUrl: string | null;
  labels: {
    stack: string;
    myRole: string;
    links: string;
    liveSite: string;
    sourceCode: string;
  };
}) {
  const externalLinks = [
    liveUrl ? { label: labels.liveSite, href: liveUrl } : null,
    sourceUrl ? { label: labels.sourceCode, href: sourceUrl } : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <Reveal delay={0.05} className="space-y-4">
      <SidebarBox label={labels.stack}>
        <ul className="flex flex-wrap gap-2">
          {stack.map((tech) => {
            const { Icon, label } = TECH[tech];
            return (
              <li key={tech}>
                <span className="inline-flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-caption text-ink">
                  <Icon className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  {label}
                </span>
              </li>
            );
          })}

          {stackExtras?.map((extra) => (
            <li key={extra}>
              <span className="inline-flex h-8 items-center rounded-lg border border-line px-3 text-caption text-secondary">
                {extra}
              </span>
            </li>
          ))}
        </ul>
      </SidebarBox>

      {role && (
        <SidebarBox label={labels.myRole}>
          <p className="text-pretty text-sm leading-[1.6] text-secondary">
            {role}
          </p>
        </SidebarBox>
      )}

      {externalLinks.length > 0 && (
        <SidebarBox label={labels.links}>
          <ul className="space-y-2">
            {externalLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-ink"
                >
                  <span className="link-underline">{item.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </SidebarBox>
      )}
    </Reveal>
  );
}
