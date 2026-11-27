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

export interface CareerTranslator {
  (key: string): string;
  raw(key: string): unknown;
}

/** Formats a structured `ExperienceEntry` role with localized qualifiers for CV/application views. */
export function formatRoleTitle(
  entry: Pick<ExperienceEntry, "id" | "role" | "employmentType" | "remote">,
  tCareer?: CareerTranslator,
): string {
  const role = tCareer ? tCareer(`experience.${entry.id}.role`) : entry.role;
  const typeLabel = tCareer
    ? tCareer(`employmentType.${entry.employmentType}`)
    : entry.employmentType;
  const qualifiers: string[] = [typeLabel];
  if (entry.remote) {
    qualifiers.push(tCareer ? tCareer("employmentType.remote") : "remote");
  }
  return `${role} (${qualifiers.join(", ")})`;
}

/**
 * Builds and sorts all timeline milestones chronologically from structured
 * `EDUCATION`, `EXPERIENCE`, and `JOURNEY_OUTLOOK` data, using `tCareer`
 * when provided to localize user-facing copy.
 */
export function buildMilestones(tCareer?: CareerTranslator): Milestone[] {
  const education: Milestone[] = EDUCATION.map((entry) => {
    const certName = entry.certificate
      ? tCareer
        ? tCareer(`education.${entry.id}.certificateName`)
        : entry.certificate.name
      : undefined;

    return {
      year: entry.startDate.slice(0, 4),
      sortKey: Date.parse(entry.startDate),
      kind: "Education",
      title: tCareer
        ? tCareer(`education.${entry.id}.programme`)
        : entry.programme,
      detail: tCareer
        ? tCareer(`education.${entry.id}.detail`)
        : (entry.detail ?? ""),
      meta: [entry.school, entry.location].filter(Boolean).join(" · "),
      tags: entry.tech?.slice(0, 3),
      details: tCareer
        ? (tCareer.raw(`education.${entry.id}.details`) as string[])
        : entry.details,
      tech: entry.tech,
      certificate: entry.certificate
        ? { ...entry.certificate, name: certName ?? entry.certificate.name }
        : undefined,
    };
  });

  const roles: Milestone[] = EXPERIENCE.map((job) => ({
    year: job.startDate.slice(0, 4),
    sortKey: Date.parse(job.startDate),
    kind: "Role",
    title: tCareer ? tCareer(`experience.${job.id}.role`) : job.role,
    detail: tCareer ? tCareer(`experience.${job.id}.summary`) : job.summary,
    meta: `${job.company} · ${job.location}`,
    tags: job.stack
      .filter((key) => key in TECH)
      .slice(0, 3)
      .map((key) => TECH[key].label),
    details: tCareer
      ? (tCareer.raw(`experience.${job.id}.achievements`) as string[])
      : job.achievements,
    tech: job.stack.map((key) => (key in TECH ? TECH[key].label : String(key))),
  }));

  return [
    ...[...education, ...roles].sort((a, b) => a.sortKey - b.sortKey),
    {
      year: tCareer ? tCareer("outlook.year") : JOURNEY_OUTLOOK.year,
      sortKey: Number.MAX_SAFE_INTEGER,
      kind: "Outlook",
      title: tCareer ? tCareer("outlook.title") : JOURNEY_OUTLOOK.title,
      detail: tCareer ? tCareer("outlook.detail") : JOURNEY_OUTLOOK.detail,
      meta: "",
    },
  ];
}
