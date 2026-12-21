import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ButtonLink } from "@/components/atoms/Button";
import { NameMark } from "@/components/atoms/NameMark";
import { GlowBackdrop } from "@/components/atoms/GlowBackdrop";
import { BackToTop } from "@/components/atoms/BackToTop";
import { CopyEmail } from "@/components/molecules/CopyEmail";
import { NAV_LINKS, SITE } from "@/data/content";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const links = [
    ...NAV_LINKS.map(({ id, href }) => ({ label: tNav(id), href })),
    { label: t("faq"), href: "/#faq" },
    { label: t("allProjects"), href: "/projects" },
  ];
  const linkStyle = "inline-flex min-h-11 items-center py-2 text-meta text-white/75 transition-colors hover:text-white";

  return (
    <footer className="relative overflow-hidden bg-surface-dark">
      <GlowBackdrop />
      <Container className="relative z-10 pt-section-sm pb-7 md:pt-section">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className="flex flex-col gap-6 p-5 sm:p-8 lg:flex-row lg:items-start lg:justify-between lg:p-10 lg:pb-4">
            <div className="max-w-md">
              <SectionHeading tone="dark" title={t("contactHeading")} description={t("contactBody")} />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-3 max-sm:[&>*]:w-full max-sm:[&>*]:justify-center sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:flex-col lg:items-start">
              <ButtonLink href={`mailto:${SITE.email}`} size="lg">
                {t("getInTouch")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <CopyEmail email={SITE.email} tone="dark" />
            </div>
          </div>
          <NameMark placement="footer" />
        </div>

        <nav aria-label={t("label")} className="mt-6 flex flex-col gap-4 sm:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 min-[425px]:grid-cols-[1fr_1fr_auto] gap-x-2 sm:flex sm:flex-wrap sm:gap-x-6">
            {links.map(({ label, href }) => (
              <Link prefetch={false} key={href} className={linkStyle} href={href}>{label}</Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
            <a className={linkStyle} href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className={linkStyle} href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className={linkStyle} href={SITE.resumeHref} download>{t("resume")} ↓</a>
          </div>
        </nav>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-5 text-caption text-white/60">
          <p>© {new Date().getFullYear()} <Link prefetch={false} href="/" className="hover:text-white">{SITE.name}</Link></p>
          <BackToTop label={tNav("backToTop")} />
        </div>
      </Container>
    </footer>
  );
}
