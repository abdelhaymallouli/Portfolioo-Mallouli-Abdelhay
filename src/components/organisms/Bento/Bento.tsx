import { getTranslations } from "next-intl/server";
import { Container, Section } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { STATS } from "@/data/content";
import { CORE_STACK } from "@/data/skills";
import { CERTIFICATIONS, LANGUAGES } from "@/data/career";
import { LeadStatCard, SupportingStatCard } from "./StatCards";
import { LanguagesCard } from "./LanguagesCard";
import { CertificationsCard } from "./CertificationsCard";
import { CoreStackCard } from "./CoreStackCard";

const [LEAD_STAT, ...SUPPORTING_STATS] = STATS;

/**
 * Bento — Server Component composing metrics, spoken languages,
 * verifiable certifications (interactive island), and the core tech marquee.
 */
export async function Bento() {
  const t = await getTranslations("evidence");

  return (
    <Section id="credentials" className="bg-subtle py-20 md:py-30">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="mt-16 flex min-h-[500px] flex-col gap-4 lg:grid lg:grid-cols-3">
          <LeadStatCard stat={LEAD_STAT} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-2 lg:grid-cols-2">
            {SUPPORTING_STATS.slice(0, 2).map((stat, i) => (
              <SupportingStatCard
                key={stat.label}
                stat={stat}
                delay={0.05 + i * 0.05}
              />
            ))}

            <LanguagesCard languages={LANGUAGES} />
            <CertificationsCard certifications={CERTIFICATIONS} />
            <CoreStackCard stack={CORE_STACK} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
