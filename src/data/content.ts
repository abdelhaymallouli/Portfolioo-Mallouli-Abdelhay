/**
 * ============================================================
 * SITE CONTENT
 * ============================================================
 * Everything written on the site that isn't a project lives here.
 * Projects have their own schema in `@/data/projects`.
 *
 * Fields are commented with what belongs in them. Replace the prose;
 * the components read from these shapes and need no edits.
 */

/* ------------------------------------------------------------------ *
 * IDENTITY
 * ------------------------------------------------------------------ */

export const SITE = {
  name: "Abdelhay Mallouli",
  /**
   * Canonical origin, no trailing slash. Drives `metadataBase`, the sitemap
   * and the structured data — change it here and everything follows.
   */
  url: "https://abdelhaymallouli.com",
  /** Job title as you'd put it on a CV. */
  role: "Software Developer",
  /** Primary positioning line. Shown in metadata and the footer. */
  positioning: "Software Developer · Tangier, Morocco",

  email: "abdelhay.mallouli@gmail.com",
  phone: "+212 635 848 683",
  location: "Tangier, Morocco",

  github: "https://github.com/abdelhaymallouli",
  linkedin: "https://www.linkedin.com/in/abdelhaymallouli",

  /**
   * Path from /public. The filename is the one that lands in the reader's
   * Downloads folder, so it carries the full name rather than being a bare
   * "resume.pdf" among a dozen others.
   */
  resumeHref: "/resume/Resume_Abdelhay_Mallouli.pdf",
  /** Booking link for the interview CTA (Cal.com, Calendly, etc.). Leave empty to hide the CTA. */
  schedulingHref: "",

  availability: {
    open: true,
    /** Engagement types you'll consider. */
    modes: ["Full-time", "Contract", "Freelance"],
  },
} as const;

/** Section ids for nav highlighting — must match the DOM, in order. */
export const SECTION_IDS = [
  "work",
  "about",
  "journey",
  "skills",
  "faq",
] as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Journey", href: "/#journey", id: "journey" },
  { label: "Skills", href: "/#skills", id: "skills" },
] as const;

/* ------------------------------------------------------------------ *
 * HERO
 * ------------------------------------------------------------------ */

export const HERO = {
  primaryCta: { label: "View projects", href: "/projects" },
  secondaryCta: { label: "Download résumé", href: SITE.resumeHref },
} as const;
