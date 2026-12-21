import {
  EDUCATION,
  EXPERIENCE,
  type ExperienceEntry,
} from "@/data/career";
import { TECH } from "@/lib/tech-icons";

export type MilestoneKind = "Education" | "Role" | "Outlook";

export interface Milestone {
  year: string;
  period: string;
  kind: MilestoneKind;
  title: string;
  detail: string;
  meta: string;
  /** Numeric timestamp from `startDate` for chronological sorting. */
  sortKey: number;
  source?: string;
  remote?: boolean;
  headings?: string[];
  details?: string[];
  tech?: string[];
  certificate?: { name: string; url?: string };
}

export interface CareerTranslator {
  (key: string): string;
  raw(key: string): unknown;
}

/** Formats a structured `ExperienceEntry` role with localized qualifiers for CV/application views. */
export function formatRoleTitle(
  entry: Pick<ExperienceEntry, "id" | "employmentType" | "remote">,
  tCareer: CareerTranslator,
): string {
  const role = tCareer(`experience.${entry.id}.role`);
  const qualifiers = [tCareer(`employmentType.${entry.employmentType}`)];
  if (entry.remote) {
    qualifiers.push(tCareer("employmentType.remote"));
  }
  return `${role} (${qualifiers.join(", ")})`;
}

/**
 * Builds and sorts all timeline milestones chronologically from structured
 * `EDUCATION`, `EXPERIENCE`, and the localised outlook.
 */
export function buildMilestones(tCareer: CareerTranslator): Milestone[] {
  const education: Milestone[] = EDUCATION.map((entry) => {
    return {
      year: entry.startDate.slice(0, 4),
      period: tCareer(`education.${entry.id}.period`),
      sortKey: Date.parse(entry.startDate),
      kind: "Education",
      title: tCareer(`education.${entry.id}.programme`),
      detail: tCareer(`education.${entry.id}.detail`),
      meta: [entry.school, entry.location].filter(Boolean).join(" · "),
      details: tCareer.raw(`education.${entry.id}.details`) as string[],
      tech: entry.tech,
      certificate: entry.certificate
        ? { ...entry.certificate, name: tCareer(`education.${entry.id}.certificateName`) }
        : undefined,
    };
  });

  const roles: Milestone[] = EXPERIENCE.map((job) => ({
    year: job.startDate.slice(0, 4),
    period: tCareer(`experience.${job.id}.period`),
    sortKey: Date.parse(job.startDate),
    kind: "Role",
    title: tCareer(`experience.${job.id}.role`),
    detail: tCareer(`experience.${job.id}.summary`),
    meta: `${job.company} · ${job.location}`,
    source: job.source,
    remote: job.remote,
    headings: tCareer.raw(`experience.${job.id}.headings`) as string[],
    details: tCareer.raw(`experience.${job.id}.achievements`) as string[],
    tech: job.stack.map((key) => (key in TECH ? TECH[key].label : String(key))),
  }));

  return [
    ...[...education, ...roles].sort((a, b) => a.sortKey - b.sortKey),
    {
      year: tCareer("outlook.year"),
      sortKey: Number.MAX_SAFE_INTEGER,
      period: tCareer("outlook.year"),
      kind: "Outlook",
      title: tCareer("outlook.title"),
      detail: tCareer("outlook.detail"),
      meta: "",
    },
  ];
}
