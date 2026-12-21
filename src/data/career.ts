import type { TechKey } from "@/lib/tech-icons";

// Dates drive Journey ordering. Display copy and period labels live in the locale files.
export interface EducationEntry {
  id: "baccalaureate" | "solicode-web" | "solicode-mobile";
  school: string;
  startDate: string;
  endDate: string;
  location: string;
  tech?: string[];
  certificate?: { url?: string };
}

export const EDUCATION: EducationEntry[] = [
  {
    id: "baccalaureate",
    school: "Anoual",
    startDate: "2023-09-01",
    endDate: "2024-06-30",
    location: "Tangier, Morocco",
  },
  {
    id: "solicode-web",
    school: "SOLICODE",
    startDate: "2024-09-01",
    endDate: "2025-07-31",
    location: "Tangier, Morocco",
    tech: ["PHP", "React", "MySQL", "JavaScript", "Git"],
    certificate: {},
  },
  {
    id: "solicode-mobile",
    school: "SOLICODE",
    startDate: "2025-09-01",
    endDate: "2026-07-31",
    location: "Tangier, Morocco",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "Laravel"],
    certificate: {},
  },
];

export interface ExperienceEntry {
  id: "logidesk" | "mooroot" | "pragmatic-minds";
  company: string;
  employmentType: "Full-time" | "Contract" | "Internship" | "Freelance";
  remote?: boolean;
  startDate: string;
  endDate?: string;
  location: string;
  stack: TechKey[];
  source?: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "logidesk",
    company: "Logidesk",
    employmentType: "Internship",
    startDate: "2026-09-01",
    endDate: "2026-10-31",
    location: "Tanger-Tétouan-Al Hoceïma, Morocco",
    stack: ["php"],
  },
  {
    id: "mooroot",
    company: "Mooroot",
    employmentType: "Internship",
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    location: "Tangier, Morocco",
    stack: ["laravel", "react", "typescript", "tailwind"],
  },
  {
    id: "pragmatic-minds",
    company: "Pragmatic Minds GmbH",
    employmentType: "Internship",
    remote: true,
    startDate: "2025-07-01",
    endDate: "2025-07-31",
    location: "Kirchheim unter Teck, Germany",
    stack: ["go", "docker", "postgresql"],
    source: "https://github.com/abdelhaymallouli/moco-bot",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  href?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "UI/UX Fundamentals with Figma",
    issuer: "Udemy",
    date: "2025",
    href: "https://www.udemy.com/certificate/UC-22ef93dd-a17b-4a70-9c99-c6ce5f1a542c/",
  },
  {
    title: "React — Complete Developer",
    issuer: "Udemy",
    date: "2024",
    href: "https://www.udemy.com/certificate/UC-fbc2fe02-ffa6-4608-bf62-80220c410c0a/",
  },
  {
    title: "Deploy Scalable React Apps on the Cloud (Linode)",
    issuer: "Udemy",
    date: "2024",
    href: "https://www.udemy.com/certificate/UC-a5d72512-d21f-4b63-ad91-ec000d730b3f/",
  },
  {
    title: "Python Web Scraping & Automation (BS4, Selenium)",
    issuer: "Udemy",
    date: "2024",
    href: "https://www.udemy.com/certificate/UC-aa53d92c-11c6-4f15-923e-7a39c0d41e8b/",
  },
  {
    title: "Bootstrap 5 — Responsive Web Design",
    issuer: "Udemy",
    date: "2024",
    href: "https://www.udemy.com/certificate/UC-ccd691bb-e081-4b7e-b04b-1fe706f39378/",
  },
  {
    title: "Selenium Web Automation Essentials",
    issuer: "Udemy",
    date: "2024",
    href: "https://www.udemy.com/certificate/UC-e1caa10f-61d7-4149-abc2-388e4987d3f2/",
  },
];

export interface SpokenLanguage {
  id: "ar" | "en" | "fr" | "de";
  name: string;
  level: string;
}

export const LANGUAGES: SpokenLanguage[] = [
  { id: "ar", name: "Arabic", level: "Native" },
  { id: "en", name: "English", level: "B2/C1 — Professional" },
  { id: "fr", name: "French", level: "B1 — Intermediate" },
  { id: "de", name: "German", level: "B1/B2 — Intermediate" },
];
