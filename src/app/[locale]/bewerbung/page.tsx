import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/pageMetadata";
import { routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/atoms/Container";
import { ButtonLink } from "@/components/atoms/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CopyEmail } from "@/components/molecules/CopyEmail";
import { TECH } from "@/lib/tech-icons";
import { SITE } from "@/data/content";
import { EXPERIENCE, LANGUAGES } from "@/data/career";
import { formatRoleTitle } from "@/utils/career";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bewerbung" });

  // Shared directly with employers. Keep crawlers able to read the noindex directive.
  return {
    ...pageMetadata("/bewerbung", locale, t("metaTitle"), t("metaDescription")),
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

/**
 * /bewerbung — application pitch.
 *
 * A single reading column rather than the earlier split-screen: a recruiter
 * scanning this wants one uninterrupted line of argument, and a pinned
 * portrait alongside it competes for attention without adding information.
 */
export default async function BewerbungPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("bewerbung");
  const tCareer = await getTranslations("career");
  const pitch = t.raw("pitch") as string[];

  return (
    <PageShell>
      <PageHeader width="reading" className="pt-24 sm:pt-28 md:pt-32">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="link-underline">{t("back")}</span>
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05}>
          <h1 className="mt-6 text-balance text-[clamp(1.75rem,8.75vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink sm:text-display-lg">
            {t("headline")}
          </h1>

          <p className="mt-6 text-pretty text-body leading-[1.7] sm:text-lead text-secondary">
            {t("intro")}
          </p>
        </Reveal>

        {/* Actions */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={SITE.resumeHref} size="lg" className="max-[360px]:pr-3 max-[360px]:text-sm">
              <Download className="h-4 w-4" aria-hidden="true" />
              {t("downloadResume")}
            </ButtonLink>
            {SITE.schedulingHref && (
              <ButtonLink
                href={SITE.schedulingHref}
                variant="secondary"
                size="lg"
              >
                {t("scheduleCall")}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </Reveal>

        {/* Pitch */}
        <Reveal delay={0.15}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 className="content-title">{t("whatIBring")}</h2>
            <ul className="mt-5 space-y-5">
              {pitch.map((point) => (
                <li
                  key={point}
                  className="flex gap-4 text-pretty text-body leading-[1.7] sm:text-lead text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.8125rem] h-px w-4 shrink-0 bg-line-strong"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Experience */}
        <Reveal delay={0.2}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 className="content-title">{t("experience")}</h2>

            <ol className="mt-5 space-y-10">
              {EXPERIENCE.map((job) => {
                const achievements = tCareer.raw(
                  `experience.${job.id}.achievements`,
                ) as string[];
                return (
                  <li key={`${job.company}-${job.startDate}`}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="text-lead font-medium text-ink">
                        {formatRoleTitle(job, tCareer)}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-muted">
                        {tCareer(`experience.${job.id}.period`)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-secondary">
                      {job.company} · {job.location}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex gap-3 text-pretty text-body leading-[1.65] text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.6875rem] h-px w-3 shrink-0 bg-line-strong"
                          />
                          {achievement}
                        </li>
                      ))}
                    </ul>

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {job.stack.map((tech) => {
                      const { Icon, label } = TECH[tech];
                      return (
                        <li
                          key={tech}
                          className="flex items-center gap-1.5 text-caption text-secondary"
                        >
                          <Icon
                            className="h-3.5 w-3.5 text-muted"
                            aria-hidden="true"
                          />
                          {label}
                        </li>
                      );
                    })}
                  </ul>
                </li>
                );
              })}
            </ol>
          </section>
        </Reveal>

        {/* Languages */}
        <Reveal delay={0.25}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 className="content-title">{t("languages")}</h2>
            <ul className="mt-8">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.id}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-4 last:border-b-0"
                >
                  <span className="text-body text-ink">
                    {tCareer(`languages.${lang.id}.name`)}
                  </span>
                  <span className="text-right text-sm text-muted">
                    {tCareer(`languages.${lang.id}.level`)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Close */}
        <Reveal delay={0.3}>
          <section className="mt-12 border-t border-line pt-7 md:mt-16 md:pt-10">
            <h2 className="content-title text-ink">
              {t("close")}
            </h2>
            <p className="mt-3 text-pretty text-body leading-[1.7] text-secondary">
              {t("availability", {
                modes: t("modes").toLowerCase(),
              })}
            </p>
            <div className="mt-7">
              <CopyEmail email={SITE.email} />
            </div>
          </section>
        </Reveal>
      </PageHeader>
    </PageShell>
  );
}
