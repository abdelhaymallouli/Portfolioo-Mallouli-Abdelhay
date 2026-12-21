import { TECH_LABELS, type TechKey } from "./tech-labels";
import { AppWindow } from "lucide-react";
import {
  SiAlpinedotjs,
  SiChartdotjs,
  SiCss,
  SiDocker,
  SiHtml5,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGo,
  SiInertia,
  SiJavascript,
  SiKotlin,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiOllama,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  FaLinkedin,
} from "@/lib/icons";

/**
 * Central registry of technology icons.
 *
 * Everything is resolved through this map so a brand rename in the upstream
 * icon set only has to be fixed in one place. Each entry carries the icon's
 * official brand colour, which components may opt into on hover.
 *
 * Note on two substitutions (verified against the installed packages):
 *  - Simple Icons no longer ships a LinkedIn glyph, so `linkedin` uses
 *    `FaLinkedin` from Font Awesome 6.
 *  - GitFlow is a branching *convention*, not a product with a logo, so
 *    `gitflow` reuses the Git mark.
 */
export type { TechKey } from "./tech-labels";

export interface TechMeta {
  /** Human-readable label rendered next to the glyph. */
  label: string;
  /** The icon component itself. */
  Icon: React.ComponentType<{ className?: string }>;
  /** Official brand hex, used for hover accents. */
  brand: string;
}

function CSharpMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="m16 0 14 8v16l-14 8-14-8V8Z" />
      <path d="M21 11a7 7 0 1 0 0 10" stroke="white" strokeWidth="3.5" fill="none" />
      <path d="M22 12v8m3-8v8m-5-5h7m-7 2.5h7" stroke="white" strokeWidth="1.2" />
    </svg>
  );
}

function DotNetMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="currentColor" />
      <text x="16" y="20" fill="white" fontSize="11" letterSpacing="-.45" fontWeight="600" textAnchor="middle">.NET</text>
    </svg>
  );
}

function VueMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M0 3h6l10 17L26 3h6L16 30Z" />
      <path opacity=".7" d="M6 3h6l4 7 4-7h6L16 20Z" />
    </svg>
  );
}

export const TECH: Record<TechKey, TechMeta> = {
  csharp: { label: TECH_LABELS.csharp, Icon: CSharpMark, brand: "#68217a" },
  dotnet: { label: TECH_LABELS.dotnet, Icon: DotNetMark, brand: "#512bd4" },
  wpf: { label: TECH_LABELS.wpf, Icon: AppWindow, brand: "#0078d4" },
  vue: { label: TECH_LABELS.vue, Icon: VueMark, brand: "#42b883" },
  nextjs: { label: TECH_LABELS.nextjs, Icon: SiNextdotjs, brand: "#000000" },
  react: { label: TECH_LABELS.react, Icon: SiReact, brand: "#61DAFB" },
  typescript: { label: TECH_LABELS.typescript, Icon: SiTypescript, brand: "#3178C6" },
  javascript: { label: TECH_LABELS.javascript, Icon: SiJavascript, brand: "#F7DF1E" },
  python: { label: TECH_LABELS.python, Icon: SiPython, brand: "#3776AB" },
  kotlin: { label: TECH_LABELS.kotlin, Icon: SiKotlin, brand: "#7F52FF" },
  html5: { label: TECH_LABELS.html5, Icon: SiHtml5, brand: "#E34F26" },
  /* Simple Icons dropped the numbered `SiCss3` mark; `SiCss` is its successor. */
  css: { label: TECH_LABELS.css, Icon: SiCss, brand: "#663399" },
  tailwind: { label: TECH_LABELS.tailwind, Icon: SiTailwindcss, brand: "#06B6D4" },
  php: { label: TECH_LABELS.php, Icon: SiPhp, brand: "#777BB4" },
  laravel: { label: TECH_LABELS.laravel, Icon: SiLaravel, brand: "#FF2D20" },
  inertia: { label: TECH_LABELS.inertia, Icon: SiInertia, brand: "#9553E9" },
  alpine: { label: TECH_LABELS.alpine, Icon: SiAlpinedotjs, brand: "#8BC0D0" },
  chartjs: { label: TECH_LABELS.chartjs, Icon: SiChartdotjs, brand: "#FF6384" },
  vite: { label: TECH_LABELS.vite, Icon: SiVite, brand: "#646CFF" },
  mysql: { label: TECH_LABELS.mysql, Icon: SiMysql, brand: "#4479A1" },
  postgresql: { label: TECH_LABELS.postgresql, Icon: SiPostgresql, brand: "#4169E1" },
  sqlite: { label: TECH_LABELS.sqlite, Icon: SiSqlite, brand: "#003B57" },
  ollama: { label: TECH_LABELS.ollama, Icon: SiOllama, brand: "#000000" },
  go: { label: TECH_LABELS.go, Icon: SiGo, brand: "#00ADD8" },
  docker: { label: TECH_LABELS.docker, Icon: SiDocker, brand: "#2496ED" },
  githubactions: { label: TECH_LABELS.githubactions,
    Icon: SiGithubactions,
    brand: "#2088FF",
  },
  gitflow: { label: TECH_LABELS.gitflow, Icon: SiGit, brand: "#F05032" },
  figma: { label: TECH_LABELS.figma, Icon: SiFigma, brand: "#F24E1E" },
  github: { label: TECH_LABELS.github, Icon: SiGithub, brand: "#181717" },
  linkedin: { label: TECH_LABELS.linkedin, Icon: FaLinkedin, brand: "#0A66C2" },
};
