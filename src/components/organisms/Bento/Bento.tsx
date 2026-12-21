import { getTranslations } from "next-intl/server";
import { Container, Section } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { CertificationsButton } from "@/components/molecules/CertificationsButton";
import { CERTIFICATIONS, LANGUAGES } from "@/data/career";
import { Skills } from "../Skills";
import { LanguagesCard } from "./LanguagesCard";

export async function Bento() {
  const t = await getTranslations("evidence");

  return (
    <Section id="skills" tone="subtle" className="md:py-16">
      <Container>
        <SectionHeading title={t("title")} />
        <div id="credentials" className="mt-6 border-y border-line-strong sm:mt-8">
          <Skills />
          <LanguagesCard languages={LANGUAGES} />
          <CertificationsButton certifications={CERTIFICATIONS} />
        </div>
      </Container>
    </Section>
  );
}
