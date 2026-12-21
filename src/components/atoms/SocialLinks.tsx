import { Mail } from "lucide-react";
import { SiGithub, FaLinkedin } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/content";

export const SOCIAL_ITEMS = [
  { key: "github",   href: SITE.github,                Icon: SiGithub   },
  { key: "linkedin", href: SITE.linkedin,              Icon: FaLinkedin },
  { key: "email",    href: `mailto:${SITE.email}`,     Icon: Mail       },
] as const;

export type SocialKey = (typeof SOCIAL_ITEMS)[number]["key"];

export function SocialLinks({
  labels,
  className,
}: {
  /**
   * Sr-only label for each key. Pass the result of `t("github")` etc.
   * so the caller controls the locale without this component importing
   * `useTranslations` directly (it may be rendered server-side or client-side).
   */
  labels: Record<SocialKey, string>;
  className?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {SOCIAL_ITEMS.map(({ key, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="grid size-11 place-items-center rounded-lg border border-white/10 text-white/60 transition-colors duration-200 ease-out hover:border-white/40 hover:text-white"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{labels[key]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
