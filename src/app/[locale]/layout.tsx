import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, localisedPath, routing } from "@/i18n/routing";
import { SITE } from "@/data/content";
import { LANGUAGES } from "@/data/career";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

/** Keep the original lettering on the name marks and project artwork. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  preload: false,
  subsets: ["latin"],
  display: "swap",
});

/** OG `locale` wants a full language_TERRITORY tag, not a bare code. */
const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  de: "de_DE",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const title = `${SITE.name} — ${t("role")}`;
  const description = t("description");

  const keywords = [
    t("role"), "Abdelhay Mallouli", "Tangier", "C#", ".NET", "WPF",
    "Laravel", "Symfony", "PHP", "React", "Vue", "TypeScript", "Go", "Kotlin",
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.url;

  return {
    metadataBase: new URL(siteUrl),
    verification: { google: "Z2cq9N35GlRPbUNivl9knYLnW9pKGf8oDrXBfn0K-MQ" },
    title: {
      default: title,
      template: `%s — ${SITE.name}`,
    },
    description,
    keywords,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    category: "technology",
    alternates: localeAlternates("", locale),
    openGraph: {
      title,
      description,
      url: localisedPath("", locale),
      siteName: title,
      type: "website",
      locale: OG_LOCALE[locale] ?? OG_LOCALE.en,
      images: [
        {
          url: "/" + locale + "/opengraph-image",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/" + locale + "/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/**
 * Builds multi-entity JSON-LD structured data localized for the active locale.
 */
function buildStructuredData({
  role,
  description,
}: {
  role: string;
  description: string;
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      jobTitle: role,
      description,
      email: `mailto:${SITE.email}`,
      url: SITE.url,
      telephone: SITE.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tangier",
        addressCountry: "Morocco",
      },
      sameAs: [SITE.github, SITE.linkedin],
      knowsAbout: [
        "Software Development", "C#", ".NET", "WPF", "SOLID", "TDD", "DDD",
        "Test-Driven Development", "Domain-Driven Design", "Hexagonal Architecture", "Symfony",
        "Full Stack Web Development",
        "React.js",
        "Next.js",
        "Laravel",
        "Go",
        "TypeScript",
        "API Architecture",
      ],
      knowsLanguage: LANGUAGES.map((language) => language.name),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: `${SITE.name} — ${role}`,
      publisher: {
        "@id": `${SITE.url}/#person`,
      },
      inLanguage: ["en", "de"],
    },
  ];
}

export const viewport: Viewport = {
  colorScheme: "light",
  /*
   * Matches --color-canvas so mobile browser chrome blends with the page.
   * This read #f8fafc — a cool slate from an earlier palette — against a warm
   * bone canvas, which is exactly the seam the comment claims it prevents.
   */
  themeColor: "#f0efec",
};

/**
 * Pre-render both locales at build time rather than on first request.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  /* An unsupported segment 404s rather than silently rendering English at a
     URL that implies another language. */
  if (!hasLocale(routing.locales, locale)) notFound();

  /* Enables static rendering — without it, anything reading a translation
     opts the whole route into dynamic rendering. */
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "nav" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const { nav, common, career, journey, certifications, projects, caseStudy, architecture } = await getMessages();
  const structuredData = buildStructuredData({
    role: tMeta("role"),
    description: tMeta("description"),
  });

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${plexMono.variable} ${inter.variable} h-full`}
    >
      {/*
       * `suppressHydrationWarning` covers attributes that browser extensions
       * inject into <body> before React hydrates — ColorZilla's
       * `cz-shortcut-listen`, password managers, and similar. Those are
       * outside our control and produce a mismatch on every load.
       *
       * Scoped to this one element and to attributes only: it does not
       * suppress mismatched children, so a real content mismatch anywhere in
       * the tree still surfaces normally.
       */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          /* Serialised from structured literals we control — no untrusted input. */
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          {t("skipToContent")}
        </a>

        <NextIntlClientProvider messages={{ nav, common, career, journey, certifications, projects, caseStudy, architecture }}>
          <SmoothScroll />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
