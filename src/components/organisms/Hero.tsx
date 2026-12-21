import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, Download } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { ButtonLink } from "@/components/atoms/Button";
import { NameMark } from "@/components/atoms/NameMark";
import { StatusDot } from "@/components/atoms/StatusDot";
import { HeroBackdrop } from "@/components/atoms/HeroBackdrop";
import { localisedPath } from "@/i18n/routing";
import { HERO, SITE } from "@/data/content";
import styles from "./Hero.module.css";

export async function Hero() {
  const locale = await getLocale();
  const t = await getTranslations("hero");

  return (
    <section className="w-full p-2 [container-type:inline-size]">
      <div className="relative flex min-h-[calc(100svh-1rem)] flex-col [--name-size:20cqw] sm:[--name-size:calc(20.5cqw_-_20px)] [--tail:0px] sm:[--tail:calc(var(--name-size)*0.2)] pt-[clamp(5.5rem,15svh,9rem)] sm:pt-[clamp(6rem,17svh,14rem)] sm:portrait:pt-[19svh] lg:landscape:pt-[clamp(6.5rem,34svh-11vw,13rem)]">
        {/* Keep the full name inside the panel on phones. Larger screens expose the descender. */}
        <div className="absolute inset-x-0 top-0 bottom-[var(--tail)] overflow-hidden rounded-3xl bg-surface-dark">
          <HeroBackdrop />
        </div>

        <Container className="relative z-10">
          <div className="mt-6 grid items-start gap-6 max-sm:[@media(max-height:750px)]:mt-4 max-sm:[@media(max-height:750px)]:gap-4 lg:mt-[clamp(1.25rem,3svh,2.5rem)] lg:landscape:grid-cols-[minmax(0,1fr)_min(40vw,28rem)] lg:gap-8 xl:gap-12">
            <div>
              <h1 className="text-balance text-[clamp(2rem,min(14.6vw,7.2svh),4.5rem)] max-sm:[&:lang(de)]:text-[8.5vw] sm:[&:lang(de)]:text-[min(8.5vw,4.5rem)] font-[650] leading-[1.03] tracking-tight text-white [overflow-wrap:anywhere] sm:portrait:text-[min(8.5vw,6rem)] lg:landscape:text-[clamp(2.75rem,min(5.45vw,14svh_-_3.8vw),4.5rem)] lg:landscape:[&:lang(de)]:text-[clamp(2.6rem,min(4.65vw,6.8svh),4.5rem)]">
                {t("headline")}
              </h1>
              {SITE.availability.open && (
                <p className="mt-3 flex items-center gap-2.5 text-meta text-white/75">
                  <StatusDot />
                  {t("availability")}
                </p>
              )}
            </div>

            <div className="max-w-xl lg:landscape:pt-2 lg:portrait:max-w-2xl">
              <p className="text-pretty text-body leading-[1.7] text-white/70 max-sm:[@media(max-height:750px)]:text-meta max-sm:[@media(max-height:750px)]:leading-[1.45] sm:text-lead lg:portrait:text-xl lg:portrait:leading-relaxed">
                {t("intro")}
              </p>

              <div className="mt-6 flex flex-col gap-3 max-sm:[@media(max-height:750px)]:mt-4 max-sm:[@media(max-height:750px)]:gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:portrait:mt-8">
                <ButtonLink
                  href={localisedPath(HERO.primaryCta.href, locale)}
                  size="lg"
                  className="border-white/25 lg:pr-4 xl:pr-6"
                >
                  {t("primaryCta")}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-focus-visible/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>

                <ButtonLink
                  href={HERO.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  /* Secondary defaults to a light fill — inverted here. */
                  className="border-white/25 bg-white/5 text-base text-white hover:border-white/40 hover:bg-white/10 lg:px-4 xl:px-6"
                >
                  {t("secondaryCta")}
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-y-0.5 group-focus-visible/btn:translate-y-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>

        <div className="relative flex flex-1 items-end max-sm:min-h-[46cqw] max-sm:pb-[3cqw] pt-8 max-sm:[@media(max-height:680px)]:pt-5">
          <div className={styles.sunrise} aria-hidden="true">
            <div className={styles.light} />
          </div>
          <NameMark placement="hero" />
        </div>
      </div>
    </section>
  );
}
