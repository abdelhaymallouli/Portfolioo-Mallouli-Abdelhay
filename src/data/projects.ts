import type { TechKey } from "@/lib/tech-icons";
import { PROJECTS_DE } from "./projects-de";

/**
 * ============================================================
 * PROJECT CONTENT SCHEMA
 * ============================================================
 *
 * HOW TO USE THIS FILE
 * --------------------
 * Each project below is a form to fill in. Every field carries a comment
 * explaining what belongs there and — where it matters — what makes a
 * strong answer versus a weak one.
 *
 * Fill in what you have. Optional fields you leave out are simply not
 * rendered; the case-study page adapts to whatever is present, so an
 * incomplete project still looks finished rather than showing empty
 * headings.
 *
 * Only `slug`, `title`, `summary`, `year`, `role`, `stack` and
 * `categories` are required.
 *
 * WRITING GUIDANCE
 * ----------------
 * Write like an engineer explaining work to another engineer.
 *
 *   Weak:   "Built a fast, scalable, modern web app using best practices."
 *   Strong: "Check-in took 40s per student because attendance was on paper.
 *            Replaced it with a QR flow that completes in under 3s."
 *
 * Be specific. Name the constraint, the decision, and the trade-off. Numbers
 * beat adjectives every time.
 */

/** Filter facets on /projects. Add a value here before using it below. */
export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "Frontend"
  | "Website"
  | "Desktop"
  | "AI & LLM"
  | "Mobile"
  | "EdTech"
  | "Dashboard"
  | "Open Source";

/** Shipping state, shown as a small label on cards. */
export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Prototype"
  | "Archived"
  | "Private";

/**
 * A measurable outcome. Prefer before/after numbers you can defend in an
 * interview — a recruiter may well ask how you measured it.
 */
export interface ProjectMetric {
  /** Numeric portion only; it animates as a counter. e.g. 70 */
  value: number;
  /** Unit or symbol appended to the value. e.g. "%", "ms", "x" */
  suffix?: string;
  /** Symbol prepended. e.g. "<", "~" */
  prefix?: string;
  /** What the number describes. e.g. "Faster check-in" */
  label: string;
  /** Optional: how it was measured. Adds credibility. */
  note?: string;
}

/** A problem you hit, and how you actually resolved it. */
export interface ProjectChallenge {
  title: string;
  /** The problem, in concrete terms. What broke, or what was too slow? */
  challenge: string;
  /** What you did about it — the specific technique, not "optimised it". */
  solution: string;
  /** Optional: what you gave up in exchange. Honesty reads as seniority. */
  tradeoff?: string;
}

/** One step in the project walkthrough. */
export interface ArchitectureNode {
  /** The component. e.g. "React SPA", "Laravel API", "MySQL" */
  layer: string;
  /** Its responsibility in one line. */
  detail: string;
}

/**
 * A screenshot slot.
 *
 * Drop the raw capture in /public/screenshots/, then point `src` at a
 * recompressed WebP beside it in `optimised/`. The originals are kept but not
 * served: full-page PNG captures ran to 7.5 MB each, and re-encoding them cut
 * the folder from 31 MB to 2.5 MB.
 */
export interface ProjectImage {
  /** Path from /public. e.g. "/screenshots/optimised/attendance-flow.webp" */
  src?: string;
  /** Describe the content for screen readers — not "screenshot". */
  alt: string;
  /**
   * Use "wide" on the opening screen for a panoramic preview frame.
   *
   * Note this describes the *capture*, not the device — a desktop page saved
   * as one tall full-page screenshot is `tall`, not `mobile`.
   */
  device?: "wide" | "tall" | "square";
  /** Optional caption shown beneath the frame. */
  caption?: string;
}

export interface Project {
  /* ---------- Identity (required) ---------- */

  /** URL segment. Lowercase, hyphenated. Changing this breaks links. */
  slug: string;
  /** Product name as you'd say it aloud. */
  title: string;
  /** One line, under ~90 chars. Shown on cards and in search results. */
  tagline: string;
  /** 2–3 sentences for the case-study hero. What is it, and for whom? */
  summary: string;
  /** Year shipped, or a range. e.g. "2025" or "2024 — 2025" */
  year: string;
  /** Your specific contribution. Be honest about scope on team projects. */
  role: string;
  categories: ProjectCategory[];
  /** Technologies with icons. Keys must exist in `@/lib/tech-icons`. */
  stack: TechKey[];
  /**
   * Libraries and tools that have no recognisable logo (PHPUnit, a Composer
   * package, a model name). Rendered as plain-text chips beside the icon
   * ones, so nothing gets dropped just because the icon set lacks a mark.
   */
  stackExtras?: string[];

  /* ---------- Presentation ---------- */

  /**
   * Featured projects appear on the home page as full case studies. Keep this
   * to 4 — the section is long, and a fifth entry is one most reviewers will
   * never scroll to.
   */
  featured?: boolean;
  repositoryDiagram?: boolean;
  status?: ProjectStatus;
  /** Display URL shown in the browser frame. e.g. "attendanceflow.app" */
  url?: string;
  /** Hero image for the case study. Falls back to a placeholder. */
  cover?: ProjectImage;
  /** Responsive artwork composed around the original application screens. */
  poster?: {
    name: string;
    /** Finished 16:9 artwork for the archive and next-project thumbnail. */
    artwork?: string;
    accent: string;
    layout: "monitor" | "laptop" | "stage" | "window" | "layers";
    headline: [string, string];
    screen?: string;
    inset?: string;
  };

  /* ---------- Context ---------- */

  /** How long it took, start to ship. e.g. "10 weeks" */
  duration?: string;
  /** Who built it. e.g. "Solo" or "3 engineers, 1 designer" */
  team?: string;
  /**
   * The situation before this existed. The single most valuable field —
   * it establishes that you solved a real problem, not an exercise.
   */
  problem?: string;
  /** Your approach, and why you chose it over the alternatives. */
  solution?: string;
  /** 3–5 scannable bullets for the home-page deep-dive. */
  highlights?: string[];

  /* ---------- Engineering detail ---------- */

  /** Ordered flow, client → storage. 4–6 nodes reads best. */
  architecture?: ArchitectureNode[];
  /** The hard parts. 2–4 entries. This is what engineers actually read. */
  challenges?: ProjectChallenge[];
  /** Outcomes with numbers attached. */
  metrics?: ProjectMetric[];
  /** What you'd do differently. Self-awareness, not self-criticism. */
  lessons?: string[];
  /** Known gaps and planned work. Shows you know what "done" means. */
  futureWork?: string[];

  /* ---------- Media & links ---------- */

  gallery?: ProjectImage[];
  links?: {
    live?: string;
    source?: string;
    /** Demo video or recorded walkthrough. */
    video?: string;
  };
}

/* ==================================================================== *
 * PROJECTS
 *
 * The three below are filled in as worked examples showing the level of
 * detail to aim for. Replace the prose with your own — the structure is
 * already correct.
 *
 * To add a project: copy any entry, change the slug, and fill it in.
 * ==================================================================== */

export const PROJECTS: Project[] = [
  {
    slug: "campusos-smart-campus-ofppt",
    highlights: [
      "Laravel checks a rotating QR code, the device and the student’s location or campus network.",
      "The attendance dashboard flags missed hours for staff to review.",
      "Ollama runs the assistant locally with Mistral.",
    ],
    title: "CampusOS — Smart Campus OFPPT",
    tagline:
      "CampusOS tracks attendance, flags missed hours and answers questions with a local AI assistant.",
    summary: "Our team of four built this prototype for the 2026 OFPPT Hackathon. Students and staff can see missed hours before absences put exam eligibility at risk.",
    year: "2026",
    role: "I worked on the Laravel backend, React and Inertia interface, local AI assistant and NativePHP mobile app.",
    categories: ["Full Stack", "EdTech", "AI & LLM", "Mobile", "Dashboard"],
    stack: [
      "php",
      "laravel",
      "inertia",
      "react",
      "tailwind",
      "vite",
      "mysql",
      "sqlite",
      "ollama",
    ],
    stackExtras: [
      "Spatie Laravel Permission",
      "NativePHP Mobile",
      "Mistral",
      "nomic-embed-text",
      "PHPUnit",
    ],

    featured: true,
    status: "Prototype",
    /*
     * Display string only. The real repo path contains a typo ("Hackahton"),
     * which `links.source` must keep verbatim or the link 404s — but there is
     * no reason to render the misspelling to every visitor.
     */
    url: "github.com/abdelhaymallouli/Smart-Campus-OFPPT",

    duration: "Hackathon sprint — OFPPT Hackathon 2026",
    team: "4 contributors",

    problem:
      "Paper registers took up the first ten minutes of class. Staff often added up missed hours weeks later, sometimes after a student had crossed the 30-hour limit. A friend could also sign in on someone else’s behalf.",
    solution:
      "Teachers project a signed QR code that changes every 30 seconds. CampusOS checks the scan time, location or campus network, and device before recording attendance. The same record drives risk alerts and notifications.",


    architecture: [
      { layer: "QR scan", detail: "The NativePHP app scans a classroom code and sends the check-in to Laravel." },
      { layer: "Attendance rules", detail: "Laravel validates the check-in and calculates how missed hours affect exam eligibility." },
      { layer: "Dashboard", detail: "Inertia sends the results to React. Students and staff see different views of the same attendance records." },
      { layer: "Campus assistant", detail: "A local Mistral model answers questions using campus documents and records available to the signed-in user." },
    ],

    challenges: [
      {
        title: "Verifying a check-in",
        challenge:
          "A QR code on a projector is trivially screenshotted and forwarded to an absent friend. The whole attendance ledger is worthless if one photo can mark someone present.",
        solution:
          "Made the code a moving target and the scan context-bound. The payload is signed with HMAC-SHA256 under the app key, regenerated every 30 seconds and rejected outside a 30-second tolerance, so a forwarded screenshot expires before it can be used. The scan must also originate within 50m of the room or from the campus Wi-Fi subnet, and a device fingerprint already used by another trainee in the same session is refused outright.",
        tradeoff:
          "Signature verification depends on server/client clock agreement, and a tight window means a slow camera or bad signal can cost a legitimate trainee their scan. We accepted that friction and gave trainers a manual override endpoint as the escape hatch, rather than widening the window and weakening the guarantee.",
      },
      {
        title: "Keeping student data on campus",
        challenge:
          "Campus attendance is regulated student data, and 'add an AI assistant' normally means shipping it to a third-party API, which is a non-starter for an institutional deployment.",
        solution:
          "Kept the entire inference path on-premise: Ollama hosting Mistral for generation and nomic-embed-text for embeddings, with a hand-rolled RAG pipeline: chunk institutional documents, embed, store vectors, rank by cosine similarity at query time. A guardrail service allow-lists campus topics and a role-aware context builder injects only the caller's own scoped data.",
        tradeoff:
          "Cosine similarity computed in PHP over all stored chunks is O(n) per query. That is fine at hackathon corpus size, but it needs a real vector index before the document set grows. Local Mistral also answers slower and less fluently than a frontier hosted model. Both were the right trade for data residency.",
      },
      {
        title: "Updating records after a scan",
        challenge:
          "Attendance is not one action — a single scan has to update the assiduity score, re-evaluate risk, award badges, recompute leaderboard rank and notify the trainee, without leaving the ledger half-written if any step fails.",
        solution:
          "Kept the write path in one DB transaction and pushed each rule set into its own injectable service, so ValidateurPointage orchestrates rather than implements. Each engine is unit-tested in isolation, which is what made the interacting rules safe to change during the sprint.",
        tradeoff:
          "Running gamification and risk recalculation synchronously inside the check-in request adds latency at exactly the moment 30 students scan at once. The database queue is already wired up, so moving that work async is the next step — we kept it inline so demo state stayed immediately consistent.",
      },
      {
        title: "Preventing timetable conflicts",
        challenge:
          "Rescheduling a session can quietly create a double-booked room, a trainer in two places, or a group with overlapping courses — and trainers, not admins, are the ones who need to move sessions.",
        solution:
          "Built SolveurConflits as a standalone service checking room, trainer and group collisions plus capacity, exposed both as a pre-submit check and as a server-side gate. Trainers submit requests instead of writing directly; admins approve from a moderation queue, and every accepted change is audit-logged.",
        tradeoff:
          "Approval-gated edits mean a trainer cannot fix their own timetable in the moment. For an institution where the timetable is a contractual artifact, traceability beat convenience.",
      },
    ],

    metrics: [
      {
        value: 30,
        suffix: "s",
        label: "QR token lifetime",
        note: "HMAC-SHA256 signed payload, regenerated and expiring every 30 seconds",
      },
      {
        value: 4,
        label: "Independent anti-fraud checks",
        note: "Signature validity, time window, GPS/Wi-Fi proximity, device fingerprint uniqueness",
      },
      {
        value: 69,
        label: "Automated tests",
        note: "PHPUnit unit and feature suites covering QR signing, check-in validation, assiduity, gamification, conflicts, RAG and the mobile API",
      },
      {
        value: 28,
        label: "Eloquent models",
        note: "Across 35 migrations — attendance, gamification, scheduling, messaging, AI and audit domains",
      },
      {
        value: 18,
        label: "Role-scoped pages",
        note: "8 admin, 6 trainer, 3 student, 1 auth — all React 19 over Inertia",
      },
      {
        value: 100,
        suffix: "%",
        label: "On-premise AI inference",
        note: "Ollama, Mistral and nomic-embed-text run locally; no student data leaves the campus network",
      },
    ],

    lessons: [
      "Rotation plus context binding beats cryptography alone. An HMAC signature proves a code is authentic, not that the person scanning it is in the room — the anti-fraud value came from stacking cheap independent signals so no single one has to be perfect.",
      "Encoding the institution's real rules is the product. The 0.5-point penalty, the 15/15 base, the 30-hour exclusion threshold — those specifics are what make the risk dashboard actionable instead of decorative, and they only came from reading OFPPT's regulations rather than designing a generic attendance app.",
      "Inertia was the right call for a role-heavy admin product under time pressure: no API contract to maintain, no client-side store, while keeping the option to drop to plain JSON endpoints for the handful of genuinely live surfaces.",
      "Pushing rules into services rather than controllers is what made the sprint survivable. Because each engine was independently unit-testable, changing one rule late didn't mean re-verifying the whole check-in flow by hand.",
      "Self-hosting an LLM buys data residency at a real cost in latency and answer quality. Worth it here, but the naive PHP cosine-similarity search is the kind of shortcut that must be paid back before the corpus grows.",
    ],

    futureWork: [
      "Replace JSON-column embeddings and in-PHP cosine similarity with a real vector index (pgvector or a dedicated store) so RAG stays sub-second as the regulation corpus grows.",
      "Move gamification, leaderboard recomputation and warning-letter generation onto the existing database queue so a classroom of simultaneous scans doesn't pay for them synchronously.",
      "Finish the offline check-in path end to end — the queue table and mobile capture exist, but reconciliation needs conflict rules and replay guarantees.",
      "Swap polling for WebSockets (Laravel Reverb) on the live scan feed, notifications and messaging to cut request volume during active sessions.",
      "Add biometric or OS-level device attestation to harden fingerprinting, which today is spoofable by a determined user.",
      "Ship PDF exports and analytics per filière, module and period, plus Arabic localisation alongside the current French interface.",
    ],

    poster: {
      name: "CampusOS",
      artwork: "/imgs/covers/campusos.webp",
      accent: "#527de4",
      layout: "monitor",
      headline: ["Academic attendance,", "measured with rigour."],
      screen: "/imgs/campusos/optimised/login.webp",
      inset: "/imgs/campusos/optimised/admin-risk.webp",
    },
    cover: {
      src: "/imgs/campusos/optimised/campusos-showcase.webp",
      alt: "CampusOS — Academic attendance, measured with rigour",
    },

    gallery: [
      {
        src: "/imgs/campusos/optimised/admin-dashboard.webp",
        device: "wide",
        alt: "CampusOS attendance dashboard with absence reports and pending reviews",
      },
      {
        src: "/imgs/campusos/optimised/admin-risk.webp",
        alt: "Risk table showing unexcused hours and follow-up actions",
      },
    ],

    links: {
      source: "https://github.com/abdelhaymallouli/Smart-Campus-OFPPT-Hackahton-2026",
    },
  },

  {
    slug: "personal-management-system",
    title: "Personal Management System",
    featured: true,
    repositoryDiagram: true,
    year: "2026",
    status: "In Development",
    categories: ["Desktop"],
    stack: ["csharp", "dotnet"],
    stackExtras: ["LINQ", "xUnit", "JSON"],
    tagline: "A C# console app built on .NET 10 for tasks, priorities and deadlines.",
    summary: "The dashboard shows what’s done, what’s pending and which deadlines have passed. I can filter my list by category, search across titles and descriptions, and pick up where I left off after closing the app.",
    role: "I built the console interface, task rules and JSON storage, and wrote xUnit tests for the task rules and storage.",
    highlights: [
      "LINQ sorts pending tasks by priority and overdue tasks by their due date.",
      "A task due today stays off the overdue list. Completed tasks and tasks without dates stay off it too.",
      "The JSON repository checks for invalid or duplicate IDs when it loads the file.",
    ],
    challenges: [
      {
        title: "How do I test deadlines without touching my task file?",
        challenge: "A test that marks a task complete should never change my own saved tasks.",
        solution: "TaskManager takes an ITaskRepository in its constructor. I pass in a fake for the rule tests. Separate xUnit tests save tasks to JSON and reopen the file to check that changes persist.",
        tradeoff: "The fake can’t catch file errors. I test empty files, malformed JSON and duplicate IDs against the file repository itself.",
      },
    ],
    poster: {
      name: "Personal Management System",
      accent: "#9366ff",
      layout: "window",
      headline: ["My tasks,", "in C#."],
    },
    cover: {
      src: "/imgs/personal-management/dashboard.webp",
      alt: "Console productivity dashboard showing pending, completed and overdue sample tasks",
    },
    links: {
      source: "https://github.com/abdelhaymallouli/PersonalManagementSystem",
    },
  },

  {
    slug: "attendanceflow-ams",
    highlights: [
      "Laravel services validate the QR token and score each check-in.",
      "Offline scans enter a queue. Sync removes duplicates before updating the register.",
      "Staff review absence notes and export attendance records as CSV.",
    ],
    title: "AttendanceFlow AMS",
    tagline:
      "Teachers start a QR session. Students check in by phone and can submit absence notes from the same app.",
    summary:
      "I built AttendanceFlow so teachers could record attendance once and use the same data for reporting. A phone scan updates the class register, and staff can review absences, supporting documents and timetable changes in one place.",
    year: "2026",
    role: "I designed the architecture and built the backend, web interface and mobile app.",
    categories: ["Full Stack", "EdTech", "Mobile", "Dashboard"],
    stack: ["laravel", "php", "tailwind", "alpine", "mysql", "vite", "chartjs"],
    stackExtras: [
      "Preline UI",
      "Laravel Sanctum",
      "Spatie Laravel Permission",
      "NativePHP Mobile",
      "PHPUnit",
    ],

    /*
     * The build ran Oct 2025 to Jun 2026 and is finished; "In Development"
     * alongside a completed date range read as a contradiction to anyone
     * checking. It is built and not publicly deployed, which is `Prototype`.
     */
    status: "Prototype",
    url: "github.com/abdelhaymallouli/AttendanceFlow-AMS",

    duration: "9 months, Oct 2025 to Jun 2026",
    team: "Solo",

    problem:
      "Teachers took attendance on paper and copied it into spreadsheets. That left room for errors and made it hard to see which students needed follow-up.",
    solution:
      "The teacher starts a session and projects a rotating QR code. Each scan is checked against the session, device and location. Teachers can review exceptions, and administrators can export the same records as CSV or PDF.",


    architecture: [
      { layer: "Android app", detail: "NativePHP reads the QR code and location. If the device is offline, it queues the check-in for later." },
      { layer: "Validation", detail: "Laravel checks the token, location, network and device. A scoring service classifies the check-in as present, late or rejected." },
      { layer: "Storage", detail: "The sync service filters out duplicate submissions before recording attendance." },
      { layer: "Tests", detail: "PHPUnit covers expired codes, location boundaries and how the individual checks affect the final result." },
    ],

    challenges: [
      {
        title: "Detecting shared QR codes",
        challenge:
          "A QR code displayed on a projector can be photographed and sent to an absent friend, who scans it from home. Signature verification alone cannot detect this — the token is genuine.",
        solution:
          "The server checks the signature first. It then weighs location, the campus network and the device fingerprint. Borderline scans go to a teacher for review.",
        tradeoff:
          "GPS can drift indoors, and students sometimes change phones. Combining signals avoids relying on one sensor, but teachers still need to check uncertain scans.",
      },
      {
        title: "Checking in offline",
        challenge:
          "Classrooms have unreliable connectivity, but attendance must not depend on the network being up at 9:00 sharp.",
        solution:
          "The mobile client queues scans locally and syncs them as a batch when connectivity returns. OfflineQueueService deduplicates on the session, student and nonce triple before writing, making the sync endpoint fully idempotent. A retried batch is a no-op.",
        tradeoff:
          "Offline scans cannot be validated against server-side rate limits at capture time, and their timestamps come from the device clock. This is bounded by the token's own 30-second expiry, evaluated server-side at sync — a stale queued token is rejected regardless of when it was captured.",
      },
      {
        title: "Supporting students without a camera",
        challenge:
          "Not every student has a phone with a working camera, and a system that hard-fails for them is worse than paper.",
        solution:
          "Every generated token also carries a short human-readable text code, uniquely allocated among live tokens. A student can type the six characters instead of scanning, and teachers retain a manual override on the session roster.",
        tradeoff:
          "The text code is easier to relay verbally to someone off-campus than a QR image is, so it leans harder on the geolocation and Wi-Fi signals to stay honest. Manual overrides bypass scoring entirely and are recorded in the audit log for that reason.",
      },
      {
        title: "Calculating absence rates",
        challenge:
          "Absence rates are read constantly — on dashboards, in at-risk reports, per student, per group, per module — and recomputing them from the raw record table on every view does not scale.",
        solution:
          "Reporting was isolated behind a ReportingService with a dedicated unit test suite, so the aggregation strategy can be swapped (query, cached, or denormalised) without touching a single controller or view.",
        tradeoff:
          "The current implementation still computes on read, which is fine at the pilot's data volume but is the first thing that will need caching or a summary table as history accumulates.",
      },
    ],

    metrics: [
      {
        value: 30,
        suffix: "s",
        label: "QR token lifetime",
        note: "Rotating HMAC-signed tokens with single-use nonces; a forwarded screenshot expires before it can be used",
      },
      {
        value: 4,
        label: "Independent validation signals",
        note: "Signature, GPS geofence, Wi-Fi subnet and device fingerprint, weighted into one accept/late/reject decision",
      },
      {
        value: 61,
        label: "Automated tests",
        note: "PHPUnit feature and unit suites, with every QR and anti-fraud service covered",
      },
      {
        value: 11,
        label: "Domain services",
        note: "Single-responsibility services keeping business logic out of the 32 controllers",
      },
      {
        value: 106,
        label: "Routes shipped",
        note: "72 web routes across three role portals plus 34 Sanctum-secured API routes for the mobile client",
      },
      {
        value: 26,
        label: "Database migrations",
        note: "Academic structure, attendance, QR security, justifications, timetabling and notifications",
      },
    ],

    lessons: [
      "Modelling trust as a weighted score instead of a chain of boolean gates was the decision that made the anti-fraud system usable. Requiring all four signals would have locked out honest students with a bad GPS fix; scoring lets the system be strict in aggregate while forgiving about any single sensor failing.",
      "Pushing logic into services before the feature count grew paid for itself repeatedly. When QR attendance was added months into the project, it slotted in as a new service package rather than a rewrite, and the existing attendance flows kept working untouched.",
      "Idempotency has to be designed into the schema, not bolted on at the endpoint. Choosing session, student and nonce as the natural dedup key early meant offline sync, network retries and double-taps all collapsed into the same already-solved problem.",
      "Building the mobile client with NativePHP kept the whole project in one language and one mental model. The trade-off is a smaller ecosystem and less community material than React Native or Flutter. Worth it for a solo developer, and something I would weigh differently on a team with existing mobile expertise.",
    ],

    futureWork: [
      "Cache or denormalise attendance-rate aggregation before the dataset outgrows on-read computation.",
      "Bluetooth/BLE beacon proximity as a fifth validation signal, to cover classrooms where GPS is unusable indoors.",
      "Push notifications for at-risk thresholds and justification decisions, replacing the current in-app notification centre.",
      "iOS build alongside the existing Android target.",
      "Parent/guardian read-only portal for minors, and automated exclusion-warning letters at configurable absence thresholds.",
      "Multi-tenant support so several training centers can share one deployment with isolated data and per-campus validation weights.",
    ],

    poster: {
      name: "AttendanceFlow AMS",
      artwork: "/imgs/covers/solicode-ams.webp",
      accent: "#625df8",
      layout: "laptop",
      headline: ["Attendance,", "tracked in real time."],
      inset: "/imgs/attendanceflow/optimised/admin-justifications.webp",
    },
    cover: {
      src: "/imgs/attendanceflow/optimised/admin-dashboard.webp",
      device: "wide",
      alt: "Administrator dashboard with attendance KPIs and Chart.js analytics",
    },

    gallery: [
      {
        src: "/imgs/attendanceflow/optimised/admin-qr.webp",
        alt: "QR attendance management screen showing session tokens",
        caption:
          "QR session control — rotating signed tokens with a fallback text code for students without a camera.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-attendance.webp",
        alt: "Attendance records table with filters by group, module, and status",
        caption:
          "Attendance register — filterable by filière, group, module, session and status.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-settings.webp",
        alt: "System settings for validation weights and campus parameters",
        caption:
          "Settings — campus coordinates, geofence radius, validation weights and score thresholds, all tunable per deployment.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-justifications.webp",
        alt: "Justification approval queue with submitted documents",
        caption:
          "Justification workflow — review submitted certificates and approve or reject in one click.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-timetable.webp",
        alt: "Timetable management grid",
        caption: "Timetable management — sessions scheduled across groups and rooms.",
      },
      {
        src: "/imgs/attendanceflow/optimised/teacher-timetable-request.webp",
        alt: "Teacher submitting a timetable change request",
        caption:
          "Timetable change request — teachers propose a move, administrators approve or reject.",
      },
      {
        src: "/imgs/attendanceflow/optimised/teacher-dashboard.webp",
        alt: "Teacher dashboard listing today's sessions",
        caption: "Teacher dashboard — today's sessions and one-tap attendance launch.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-logs.webp",
        alt: "Audit log listing attendance and administrative actions",
        caption: "Audit log — every override, approval and scan verdict is traceable.",
      },
      {
        src: "/imgs/attendanceflow/optimised/admin-users.webp",
        alt: "User management screen with role assignment",
        caption:
          "User management — RBAC role assignment across admin, teacher and student.",
      },
      {
        src: "/imgs/attendanceflow/optimised/landing.webp",
        alt: "AttendanceFlow AMS public landing page presenting the product",
        caption: "Public landing page — the entry point for all three user roles.",
      },
    ],

    links: {
      source: "https://github.com/abdelhaymallouli/AttendanceFlow-AMS",
    },
  },

  {
    slug: "youss-pub",
    featured: true,
    title: "Youss Pub",
    tagline: "A bilingual print catalog and quote builder for a print shop in Tangier.",
    summary: "Customers choose a product, configure the print job and get an initial estimate. The workshop reviews the request before confirming the quote.",
    role: "I built the product catalog, pricing interface and quote form in Vue and TypeScript.",
    highlights: [
      "Vue Router gives each product its own page. Vue I18n handles French and English copy.",
      "The Vite build pre-renders public pages so the catalog is readable before Vue loads.",
      "VeeValidate uses Zod schemas to check quote requests before submission."
    ],
    year: "2026",
    categories: [
      "Website",
      "Frontend"
    ],
    stack: [
      "vue",
      "typescript",
      "vite",
      "tailwind"
    ],
    stackExtras: [
      "Vue Router",
      "Vue I18n",
      "VeeValidate",
      "Zod",
      "Vitest"
    ],
    status: "Live",
    url: "www.yousspub.ma",
    poster: {
      name: "Youss Pub",
      accent: "#f2334e",
      layout: "window",
      headline: [
        "From print specs",
        "to a quote."
      ]
    },
    cover: {
      src: "/imgs/websites/youss-pub.webp",
      alt: "Youss Pub home page with a printing press and quote button"
    },
    gallery: [
      {
        src: "/imgs/websites/youss-products.webp",
        alt: "Print catalog with product type filters"
      },
      {
        src: "/imgs/websites/youss-quote.webp",
        alt: "Quote request form and workshop contact information"
      }
    ],
    links: {
      live: "https://www.yousspub.ma/"
    }
  },
  {
    slug: "dr-laila-khairane",
    title: "Dr Laila Khairane",
    tagline: "A dental practice website where patients can explore treatments and request an appointment.",
    summary: "The site brings treatments, opening hours and directions together for a dental practice in Tangier. Patients can request a consultation, call the practice or start a WhatsApp conversation.",
    role: "I developed the responsive Next.js site and the appointment request form.",
    highlights: [
      "React components group treatment information, the clinic gallery and contact options on one page.",
      "The form collects a consultation type, preferred date and time slot.",
      "Direct links open WhatsApp, the phone dialler or directions to the clinic."
    ],
    year: "2026",
    categories: [
      "Website",
      "Frontend"
    ],
    stack: [
      "nextjs",
      "react",
      "typescript",
      "tailwind"
    ],
    stackExtras: [
      "App Router",
      "Lucide",
      "Vercel Analytics"
    ],
    status: "Live",
    url: "www.dentistelailakhairane.ma",
    poster: {
      name: "Dr Laila Khairane",
      accent: "#89adc5",
      layout: "stage",
      headline: [
        "Dental care",
        "in Tangier."
      ]
    },
    cover: {
      src: "/imgs/websites/dr-laila-khairane.webp",
      alt: "Dr Laila Khairane’s practice homepage with appointment and WhatsApp buttons"
    },
    gallery: [
      {
        src: "/imgs/websites/khairane-services.webp",
        alt: "Treatment cards on the clinic website"
      },
      {
        src: "/imgs/websites/khairane-contact.webp",
        alt: "Appointment request form with time slots and practice details"
      }
    ],
    links: {
      live: "https://www.dentistelailakhairane.ma/"
    }
  },
  {
    slug: "venuvibe",
    highlights: [
      "React hooks keep date and category filters independent.",
      "The PHP backend reads listings and booking requests from MySQL.",
      "Venue owners manage availability and respond to requests in their dashboard.",
    ],
    title: "VenuVibe",
    tagline:
      "Event planners find and book venues while owners manage availability and requests.",
    summary: "Planners filter venues and request a date. The owner sees the same request alongside the venue’s availability.",
    year: "2025",
    role: "Full-stack developer",
    categories: ["Full Stack", "Frontend"],
    stack: ["react", "typescript", "php", "mysql", "vite"],
    stackExtras: [
      "Agile development",
      "Component-based architecture",
      "State management",
    ],

    featured: true,
    status: "Live",

    challenges: [
      {
        title: "Combining date and category filters",
        challenge:
          "Planners need to change dates without losing their selected categories.",
        solution:
          "I kept dates and categories in separate React hooks so I could change or test either filter independently.",
      },
      {
        title: "Loading the owner dashboard",
        challenge:
          "Owners check the same venue listings and booking requests throughout the day. Repeating the database work on each visit slowed the dashboard down.",
        solution:
          "I adjusted the MySQL joins and cached frequently requested data so the dashboard could reuse earlier results.",
      },
    ],

    poster: {
      name: "VenuVibe",
      accent: "#ad68fb",
      layout: "stage",
      headline: ["Find the space.", "Plan the event."],
    },
    cover: {
      src: "/screenshots/optimised/Venuvibe.webp",
      alt: "VenuVibe event marketplace showing venue listings with date and category filters",
    },

    links: {
      live: "https://venuvibe-deploy.vercel.app/",
      source:
        "https://github.com/abdelhaymallouli/Venuvibe-Event-Planning-Platform",
    },
  },

  {
    slug: "restaurant-of-tangier",
    title: "Restaurants of Tangier",
    tagline: "Find a restaurant in Tangier, check its specialty and open the map.",
    summary: "I built a restaurant directory for Tangier with a public search page and an admin panel. An administrator can update a restaurant’s address or map link without editing the page itself.",
    year: "2024",
    role: "Full-stack developer",
    categories: ["Full Stack"],
    stack: ["javascript", "html5", "css"],
    stackExtras: ["Node.js", "Express", "JSON"],
    highlights: [
      "The restaurant list and detail pages read from the same Express API.",
      "The detail page uses the ID in the URL to fetch a single restaurant.",
      "The admin panel adds, edits and removes listings. The server saves each change to a JSON file.",
    ],
    poster: {
      name: "Restaurants of Tangier",
      artwork: "/imgs/covers/restaurants-of-tangier.webp",
      accent: "#39c19b",
      layout: "monitor",
      headline: ["Where to eat", "in Tangier."],
    },
    cover: {
      src: "/screenshots/optimised/RestaurantOfTangier.webp",
      alt: "Restaurant search over a sunset view of Tangier’s waterfront",
    },
    gallery: [
      {
        src: "/screenshots/optimised/RestaurantOfTangierAdmin.webp",
        alt: "Restaurant editor and searchable table of listings with edit and delete controls",
      },
    ],
    links: { source: "https://github.com/abdelhaymallouli/Restaurant-of-Tangier" },
  },

  {
    slug: "world-haven-book-store",
    title: "WordHaven",
    tagline: "Browse books by category, save a reading list and mark books as finished.",
    summary: "I built a bookstore interface where readers can search by title, read a summary and explore related books. The reading list stays in the same browser between visits, without an account.",
    year: "2024",
    role: "Frontend developer",
    categories: ["Frontend"],
    stack: ["javascript", "html5", "css"],
    stackExtras: ["JSON", "localStorage"],
    highlights: [
      "The catalog and detail pages load their book data from the same JSON file.",
      "The detail page recommends other books in the same category.",
      "The wishlist and reading status are saved separately in localStorage.",
    ],
    poster: {
      name: "WordHaven",
      artwork: "/imgs/covers/word-haven.webp",
      accent: "#71b86c",
      layout: "stage",
      headline: ["A bookstore made", "for readers."],
    },
    cover: {
      src: "/screenshots/optimised/wordhaven.webp",
      alt: "WordHaven reading list banner, weekly highlights and book catalog",
      device: "tall",
    },
    links: { source: "https://github.com/abdelhaymallouli/WordHaven-Bookstore" },
  },

  {
    slug: "weatherwise",
    highlights: [
      "Geopy turns the city name into latitude and longitude.",
      "The Python client sends those coordinates to the weather service using Requests.",
      "Tkinter displays the readings together so you can check the wind and temperature in one place.",
    ],
    title: "WeatherWise",
    tagline:
      "Search a city to see its temperature, humidity, wind speed and air pressure in one desktop window.",
    summary: "I wanted to check the weather with a single search. You enter a city name, and the app finds its coordinates and uses them to request local conditions.",
    year: "2024",
    role: "Developer",
    categories: ["Desktop"],
    stack: ["python"],
    stackExtras: [
      "Tkinter",
      "Requests",
      "Geopy",
      "API integration",
      "Error handling",
      "Object-oriented programming",
    ],


    poster: {
      name: "WeatherWise",
      accent: "#1dadd7",
      layout: "window",
      headline: ["Local weather,", "at a glance."],
    },
    cover: {
      src: "/screenshots/optimised/WeatherWise.webp",
      alt: "WeatherWise desktop interface showing current conditions and forecast for a searched location",
    },

    links: { source: "https://github.com/abdelhaymallouli/WeatherWise" },
  },

  {
    slug: "personal-finance-manager",
    highlights: [
      "PHP saves income and expenses in MySQL and handles changes to individual transactions.",
      "The dashboard groups expenses by category so a long list of purchases is easier to compare.",
      "Chart.js plots those totals alongside the recent transactions.",
    ],
    title: "Personal Finance Manager",
    tagline:
      "Track income and expenses, then compare spending by category with interactive charts.",
    summary:
      "I built a dashboard that turns individual transactions into a monthly view of income and spending. A category breakdown shows where the money went.",
    year: "2024",
    role: "Full-stack developer",
    categories: ["Full Stack", "Dashboard"],
    stack: ["php", "mysql", "javascript", "chartjs", "css"],
    stackExtras: [
      "MVC architecture",
      "Data visualisation",
      "Secure CRUD operations",
    ],


    poster: {
      name: "Personal Finance Manager",
      accent: "#24c997",
      layout: "layers",
      headline: ["See where your", "money goes."],
    },
    cover: {
      src: "/screenshots/optimised/PersonalFinance.webp",
      alt: "Personal finance dashboard with spending charts and a recent transaction list",
    },

    links: {
      source: "https://github.com/abdelhaymallouli/personal-finance-app-php",
    },
  },

  {
    slug: "farha-cultural-event-platform",
    highlights: [
      "PHP controllers handle event searches and ticket reservations.",
      "Visitors can download an invoice for a booking.",
      "The data layer uses prepared PDO statements for MySQL queries.",
    ],
    title: "Farha Cultural Event Platform",
    tagline:
      "Browse cultural events, reserve tickets and download invoices in one place.",
    summary: "I built the booking flow for a cultural association, from filtering the event calendar to downloading an invoice for a reservation.",
    year: "2024",
    role: "Full-stack developer",
    categories: ["Full Stack", "Backend"],
    stack: ["php", "mysql", "javascript"],
    stackExtras: [
      "PHP 8 (OOP)",
      "PDO prepared statements",
      "Bcrypt authentication",
      "Relational database design",
      "Page Controller pattern",
    ],


    poster: {
      name: "Farha",
      accent: "#eb657f",
      layout: "stage",
      headline: ["Local events,", "one ticket away."],
    },
    cover: {
      src: "/screenshots/optimised/FarhaCultural.webp",
      alt: "Farha cultural event platform showing an event listing with filters and a booking action",
    },

    links: {
      source:
        "https://github.com/abdelhaymallouli/Event-management-of-a-cultural-association",
    },
  },
];

/* ------------------------------------------------------------------ *
 * Derived collections — computed so they can never drift from the data.
 * ------------------------------------------------------------------ */

/**
 * Escape hatch for work in progress: prefix a slug with `_` to keep an entry
 * in the file but out of every listing and route.
 */
export const VISIBLE_PROJECTS = PROJECTS.filter(
  (project) => !project.slug.startsWith("_"),
);

export const FEATURED_PROJECTS = VISIBLE_PROJECTS.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string): Project | undefined {
  return VISIBLE_PROJECTS.find((project) => project.slug === slug);
}

/**
 * Applies locale-specific copy overlays onto a structural `Project` entry,
 * leaving slugs, stacks, URLs, images, and metric numbers untouched.
 */
export function localizeProject(project: Project, locale: string): Project {
  if (locale !== "de") return project;
  const tr = PROJECTS_DE[project.slug];
  if (!tr) return project;

  return {
    ...project,
    tagline: tr.tagline,
    poster: project.poster && tr.headline
      ? { ...project.poster, artwork: undefined, headline: tr.headline }
      : project.poster,
    summary: tr.summary,
    role: tr.role,
    status: tr.status ?? project.status,
    duration: tr.duration ?? project.duration,
    team: tr.team ?? project.team,
    problem: tr.problem ?? project.problem,
    solution: tr.solution ?? project.solution,
    highlights: tr.highlights ?? project.highlights,
    stackExtras: tr.stackExtras ?? project.stackExtras,
    architecture: tr.architecture ?? project.architecture,
    challenges: tr.challenges ?? project.challenges,
    metrics: project.metrics?.map((metric, i) => ({
      ...metric,
      label: tr.metrics?.[i]?.label ?? metric.label,
      note: tr.metrics?.[i]?.note ?? metric.note,
    })),
    cover: project.cover
      ? {
          ...project.cover,
          alt: tr.coverAlt ?? project.cover.alt,
          caption: tr.coverCaption ?? project.cover.caption,
        }
      : undefined,
    gallery: project.gallery?.map((img, i) => ({
      ...img,
      alt: tr.gallery?.[i]?.alt ?? img.alt,
      caption: tr.gallery?.[i]?.caption ?? img.caption,
    })),
  };
}

export function getLocalizedProjects(locale: string): Project[] {
  return VISIBLE_PROJECTS.map((project) => localizeProject(project, locale));
}

export function getLocalizedFeaturedProjects(locale: string): Project[] {
  return FEATURED_PROJECTS.map((project) => localizeProject(project, locale));
}

export function getLocalizedProjectBySlug(
  slug: string,
  locale: string,
): Project | undefined {
  const project = getProjectBySlug(slug);
  return project ? localizeProject(project, locale) : undefined;
}

const categoryNamesDE: Partial<Record<ProjectCategory, string>> = {
  "Full Stack": "Full-Stack",
  "AI & LLM": "KI & LLM",
  Website: "Webseite",
  Mobile: "Mobil",
  EdTech: "Bildung",
};

// Keep both language catalogues and detail-page content out of the client grid.
export function getArchiveProjects(locale: string) {
  return getLocalizedProjects(locale).map(({
    slug, title, url, year, tagline, status, categories, stack, stackExtras, poster, cover, gallery,
  }) => ({
    slug, title, url, year, tagline, status, categories, stack, stackExtras, poster,
    cover: cover ?? gallery?.[0],
    categoryLabels: categories.map((name) =>
      locale === "de" ? categoryNamesDE[name] ?? name : name
    ),
  }));
}

export type ArchiveProject = ReturnType<typeof getArchiveProjects>[number];
