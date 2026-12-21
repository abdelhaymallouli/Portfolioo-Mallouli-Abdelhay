"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/atoms/Container";
import { ButtonLink } from "@/components/atoms/Button";
import { Logo } from "@/components/atoms/Logo";
import { LocaleSwitcher } from "@/components/molecules/LocaleSwitcher";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_LINKS, SECTION_IDS, SITE } from "@/data/content";

/**
 * Floating navigation.
 *
 * The bar detaches from the viewport edge and rides as a rounded dark pill
 * inset from both sides. That inset is what makes it read as an object over
 * the page rather than a browser chrome bar welded to the top.
 *
 * At rest it is transparent so the hero shows through; past 8px of scroll it
 * gains a dark translucent fill and a blur. The dark ground is deliberate —
 * it separates the nav from a page that is otherwise entirely light, and it
 * lets the CTA marker sit at full saturation without competing with anything
 * around it.
 */
export function Navbar({
  trackSections = false,
  /** See `PageShell` — false on every page that opens on light canvas. */
  darkHero = false,
}: {
  trackSections?: boolean;
  darkHero?: boolean;
}) {
  const t = useTranslations("nav");
  const reduceMotion = useMotionPreference();
  const [scrolled, setScrolled] = useState<boolean | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const hideBar = trackSections && scrolled && nearFooter && !menuOpen;

  // Native fragments work even when the visitor revisits the current hash.
  const SectionLink = trackSections ? "a" : Link;
  const activeSection = useActiveSection(trackSections ? SECTION_IDS : []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Match the shared underline's position and width without a layout projection tree.
  const underline = useRef<HTMLSpanElement>(null);
  const previous = useRef<DOMRect | null>(null);
  useLayoutEffect(() => {
    const line = underline.current;
    const from = previous.current;
    const to = line?.getBoundingClientRect() ?? null;
    previous.current = to;
    if (!line || !from?.width || !to?.width || reduceMotion) return;
    const shift = from.left - to.left;
    line.animate([
      { transform: `translateX(${shift}px) scaleX(${from.width / to.width})` },
      { transform: "none" },
    ], { duration: 300, easing: "cubic-bezier(0, 0, 0.2, 1)" });
  }, [activeSection, reduceMotion]);

  // A short results page can expose the footer even before the first scroll.
  useEffect(() => {
    if (!trackSections) return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.intersectionRatio >= 0.6),
      { threshold: 0.6 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [trackSections]);

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";

    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => setMenuOpen(false);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    wide.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      html.style.overflow = prev;
      wide.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menuOpen]);

  // Closing on navigation is handled by the links themselves, not by an
  // effect watching `pathname`: most nav links are hash links to the current
  // page, which never change `pathname`, so an effect would miss them.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={header}
      inert={Boolean(hideBar)}
      className="motion-safe:transition-[transform,opacity] motion-safe:duration-350 motion-safe:ease-[cubic-bezier(0,0,0.2,1)] inert:opacity-0 inert:motion-safe:[transform:translateY(-80px)] fixed inset-x-0 top-3 sm:top-4 z-50 mx-auto w-full lg:max-w-[calc(100%-4rem)]">
      <Container>
        <div
          className={cn(
            "rounded-xl",
            scrolled === null ? "nav-initial" : "transition-colors duration-200 ease-out",
            /*
             * Transparent at rest only where something dark sits behind it —
             * i.e. the home hero, where a fill would read as a second box
             * stacked on the first.
             *
             * Everywhere else the page opens on light canvas, and the bar's
             * contents are white, so staying transparent made the wordmark and
             * links invisible until the first scroll. Those pages get the pill
             * immediately.
             */
            scrolled || menuOpen || !darkHero
              ? "border border-white/10 bg-black/85 backdrop-blur-lg"
              : "border border-transparent",
          )}
        >
          <div className="flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-5 lg:gap-3 xl:gap-6">
            <Link prefetch={false}
              href="/"
              onClick={closeMenu}
              aria-label={t("home", { name: SITE.name })}
              className="group/logo flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary transition-transform duration-200 ease-out group-hover/logo:-rotate-6">
                <Logo className="h-full w-full text-ink" />
              </span>
              <span className="text-sm font-brand font-medium tracking-tight text-white sm:text-body">
                {SITE.name}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              aria-label={t("primary")}
              className="hidden items-baseline xl:gap-2 lg:flex"
            >
              {NAV_LINKS.map((link) => {
                const active = trackSections && activeSection === link.id;

                return (
                  <SectionLink
                    key={link.href}
                    href={trackSections ? `#${link.id}` : link.href}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "relative px-2 xl:px-3 py-3 text-sm whitespace-nowrap font-medium transition-colors duration-200",
                      active ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {/* Label by id, so the data keeps the structure and the
                        catalogue keeps the words. */}
                    {t(link.id)}
                    {active && (
                      <span
                        ref={underline}
                        className="absolute origin-left inset-x-3 -bottom-0.5 h-px bg-primary"
                      />
                    )}
                  </SectionLink>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <LocaleSwitcher className="hidden sm:flex" onSelect={closeMenu} />

              {/*
               * Straight to mail rather than to an in-page anchor: the
               * contact section was merged into the footer, so `#contact` no
               * longer exists as a scroll target.
               */}
              <ButtonLink
                href={`mailto:${SITE.email}`}
                size="sm"
                className="hidden min-h-11 sm:inline-flex lg:pointer-fine:min-h-9"
              >
                {t("getInTouch")}
              </ButtonLink>

              <button
                ref={toggle}
                type="button"
                onClick={() => {
                  setMenuMounted(true);
                  setMenuOpen((open) => !open);
                }}
                aria-expanded={menuOpen}
                aria-controls={menuMounted ? "mobile-nav" : undefined}
                aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
                className="-mr-1 grid size-11 place-items-center rounded-lg text-white transition-colors duration-200 hover:bg-white/10 lg:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile sheet — lives inside the pill so it shares the rounding. */}
          {menuMounted && (
          <nav
            id="mobile-nav"
            aria-label={t("mobile")}
            inert={!menuOpen}
            className={cn(
              "grid overflow-hidden lg:hidden motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0,0,0.2,1)]",
              menuOpen ? "grid-rows-[1fr] opacity-100 starting:grid-rows-[0fr] starting:opacity-0" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
                <div data-lenis-prevent className="flex max-h-[calc(100dvh-6rem-env(safe-area-inset-bottom))] [@media(max-height:480px)]:grid [@media(max-height:480px)]:grid-cols-2 [@media(max-height:480px)]:gap-x-4 flex-col overflow-y-auto overscroll-contain px-4 pb-4 sm:px-5">
                  {NAV_LINKS.map((link) => (
                    <SectionLink
                      key={link.href}
                      href={trackSections ? `#${link.id}` : link.href}
                      onClick={closeMenu}
                      aria-current={trackSections && activeSection === link.id ? "location" : undefined}
                      className="border-t border-white/10 py-3.5 text-base text-white/85 hover:text-white aria-current:text-primary"
                    >
                      {t(link.id)}
                    </SectionLink>
                  ))}
                  <Link prefetch={false}
                    href="/projects"
                    onClick={closeMenu}
                    className="border-t border-white/10 py-3.5 text-base text-white/85 hover:text-white aria-current:text-primary"
                  >
                    {t("allProjects")}
                  </Link>

                  {/* The switcher is hidden beside the CTA below `sm`, so the
                      sheet is where it lives on a phone. */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 sm:hidden">
                    <span className="text-sm text-white/75">
                      {t("language")}
                    </span>
                    <LocaleSwitcher onSelect={closeMenu} />
                  </div>

                  <ButtonLink href={`mailto:${SITE.email}`} className="mt-4 min-h-11 w-full shrink-0 sm:hidden" onClick={closeMenu}>
                    {t("getInTouch")}
                  </ButtonLink>
                  <ButtonLink
                    href={SITE.resumeHref}
                    variant="secondary"
                    size="md"
                    className="mt-3 min-h-11 w-full shrink-0"
                    onClick={closeMenu}
                  >
                    {t("downloadResume")}
                  </ButtonLink>
                </div>
            </div>
          </nav>
          )}
        </div>
      </Container>
    </header>
  );
}
