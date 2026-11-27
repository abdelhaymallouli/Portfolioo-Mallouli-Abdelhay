import {
  EDUCATION,
  EXPERIENCE,
  JOURNEY_OUTLOOK,
  type ExperienceEntry,
} from "@/data/career";
import { TECH } from "@/lib/tech-icons";

export type MilestoneKind = "Education" | "Role" | "Outlook";

export interface Milestone {
  year: string;
  kind: MilestoneKind;
  title: string;
  detail: string;
  meta: string;
  /** Numeric timestamp from `startDate` for chronological sorting. */
  sortKey: number;
  tags?: string[];
  details?: string[];
  tech?: string[];
  certificate?: { name: string; url?: string };
}

/** Formats a structured `ExperienceEntry` role with its qualifiers for CV/application views. */
export function formatRoleTitle(entry: Pick<ExperienceEntry, "role" | "employmentType" | "remote">): string {
  const qualifiers: string[] = [entry.employmentType];
  if (entry.remote) qualifiers.push("remote");
  return `${entry.role} (${qualifiers.join(", ")})`;
}

/**
 * Builds and sorts all timeline milestones chronologically from structured
 * `EDUCATION`, `EXPERIENCE`, and `JOURNEY_OUTLOOK` data.
 */
export function buildMilestones(): Milestone[] {
  const education: Milestone[] = EDUCATION.map((entry) => ({
    year: entry.startDate.slice(0, 4),
    sortKey: Date.parse(entry.startDate),
    kind: "Education",
    title: entry.programme,
    detail: entry.detail ?? "",
    meta: [entry.school, entry.location].filter(Boolean).join(" · "),
    tags: entry.tech?.slice(0, 3),
    details: entry.details,
    tech: entry.tech,
    certificate: entry.certificate,
  }));

  const roles: Milestone[] = EXPERIENCE.map((job) => ({
    year: job.startDate.slice(0, 4),
    sortKey: Date.parse(job.startDate),
    kind: "Role",
    title: job.role,
    detail: job.summary,
    meta: `${job.company} · ${job.location}`,
    tags: job.stack
      .filter((key) => key in TECH)
      .slice(0, 3)
      .map((key) => TECH[key].label),
    details: job.achievements,
    tech: job.stack.map((key) => (key in TECH ? TECH[key].label : String(key))),
  }));

  return [
    ...[...education, ...roles].sort((a, b) => a.sortKey - b.sortKey),
    {
      year: JOURNEY_OUTLOOK.year,
      sortKey: Number.MAX_SAFE_INTEGER,
      kind: "Outlook",
      title: JOURNEY_OUTLOOK.title,
      detail: JOURNEY_OUTLOOK.detail,
      meta: "",
    },
  ];
}
