import { getTranslations } from "next-intl/server";
import { Container } from "@/components/atoms/Container";
import { GlowBackdrop } from "@/components/atoms/GlowBackdrop";
import { SocialLinks, type SocialKey } from "@/components/atoms/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";

export async function About() {
  const t = await getTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];

  const socialLabels: Record<SocialKey, string> = {
    github: t("github"),
    linkedin: t("linkedin"),
    email: t("email"),
  };

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-surface-dark"
    >
      <GlowBackdrop />

      <Container className="relative z-10 grid max-w-6xl items-start gap-7 py-section-sm md:grid-cols-[1fr_2fr] md:gap-12 md:py-section lg:gap-20">
        <Reveal className="flex flex-wrap items-center justify-between gap-5 md:flex-col md:items-start md:gap-7">
          <h2 className="section-title text-white">
            {t("heading")}
          </h2>
          <SocialLinks labels={socialLabels} />
        </Reveal>

        <div className="max-w-[66ch] space-y-4">
          <Reveal delay={0.05}>
            <p className="text-balance text-xl font-medium leading-snug tracking-tight text-white sm:text-[1.375rem]">
              {t("intro")}
            </p>
          </Reveal>
          {paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={0.1 + index * 0.05}>
              <p className="text-pretty text-body leading-relaxed text-white/75 sm:text-base">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
