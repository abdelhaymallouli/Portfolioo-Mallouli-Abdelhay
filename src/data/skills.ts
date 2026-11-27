import type { TechKey } from "@/lib/tech-icons";

/**
 * ============================================================
 * SKILLS & TECHNOLOGIES — SINGLE SOURCE OF TRUTH
 * ============================================================
 * All technology lists rendered across the portfolio (`Bento`
 * marquee and `Skills` ecosystem grid) read from this module.
 */

/**
 * Core stack shown in the Evidence (`Bento`) marquee, ordered by how central
 * each technology is to day-to-day production work.
 */
export const CORE_STACK: TechKey[] = [
  "laravel",
  "php",
  "go",
  "react",
  "nextjs",
  "typescript",
  "javascript",
  "kotlin",
  "python",
  "tailwind",
  "alpine",
  "inertia",
  "vite",
  "mysql",
  "postgresql",
  "sqlite",
  "docker",
  "githubactions",
  "gitflow",
  "ollama",
  "figma",
];

/**
 * Full icon-backed ecosystem rendered in the `Skills` section.
 * Extends `CORE_STACK` (excluding `postgresql`, which appears in `ECOSYSTEM_EXTRAS`)
 * with additional web/visualisation primitives (`html5`, `css`, `chartjs`).
 */
export const ECOSYSTEM_TECH: TechKey[] = [
  "laravel",
  "php",
  "go",
  "react",
  "nextjs",
  "typescript",
  "javascript",
  "python",
  "kotlin",
  "tailwind",
  "mysql",
  "sqlite",
  "docker",
  "githubactions",
  "gitflow",
  "figma",
  "alpine",
  "inertia",
  "vite",
  "html5",
  "css",
  "ollama",
  "chartjs",
];

/**
 * Tools, protocols, and practices without a logo mark in `TECH`,
 * rendered as plain pill badges in `Skills`.
 */
export const ECOSYSTEM_EXTRAS: string[] = [
  "PostgreSQL",
  "REST APIs",
  "GraphQL",
  "OAuth2 / OpenID",
  "Microsoft Graph API",
  "Personio SDK",
  "PHPUnit / TDD",
  "NativePHP",
  "Spatie RBAC",
  "Retrofit",
  "MVVM",
  "Scrum / GitFlow",
];

/**
 * Programming languages written in production, ordered by usage.
 * Reserved for future categorised/language-focused views.
 */
export const DEV_LANGUAGES: TechKey[] = [
  "php",
  "go",
  "typescript",
  "javascript",
  "python",
  "kotlin",
];

export interface SkillGroup {
  title: string;
  /** Technologies with icons — keys from `@/lib/tech-icons`. */
  items: TechKey[];
  /** Plain-text entries for things without a recognisable logo. */
  extras?: string[];
}

/**
 * Categorised skill groups by architectural layer.
 * Reserved for future structured/grouped skills views.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Backend",
    items: ["laravel", "php", "go", "mysql"],
    extras: ["PostgreSQL", "REST & GraphQL APIs", "RBAC", "SOLID", "TDD (PHPUnit)"],
  },
  {
    title: "Frontend",
    items: ["react", "nextjs", "typescript", "tailwind"],
    extras: ["GraphQL", "React Query", "Alpine.js", "Atomic Design"],
  },
  {
    title: "Infrastructure",
    items: ["docker", "githubactions"],
    extras: ["Linux (Apache)", "CI/CD", "Astro"],
  },
  {
    title: "Practice",
    items: ["gitflow", "figma"],
    extras: ["Code review", "ESLint / Prettier", "Clean architecture", "Client presentation"],
  },
  {
    title: "Also working with",
    items: [],
    extras: [
      "Django",
      "Python (automation / Selenium)",
      "Kotlin (Jetpack Compose)",
      "OAuth2 / OpenID",
      "Microsoft Graph API",
      "Claude API",
      "GDPR compliance",
    ],
  },
];
