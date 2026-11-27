import type {
  ProjectChallenge,
  ProjectMetric,
  ProjectStatus,
} from "./projects";

/**
 * German translations for project prose, keeping structural fields
 * (slug, stack, urls, image paths, metric numbers) in `projects.ts`.
 */
export interface LocalizedProjectCopy {
  tagline: string;
  summary: string;
  role: string;
  status?: ProjectStatus;
  duration?: string;
  team?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  challenges?: ProjectChallenge[];
  metrics?: Array<Pick<ProjectMetric, "label" | "note">>;
  coverAlt?: string;
  coverCaption?: string;
  gallery?: Array<{ alt: string; caption?: string }>;
}

export const PROJECTS_DE: Record<string, LocalizedProjectCopy> = {
  "campusos-smart-campus-ofppt": {
    tagline:
      "Fälschungssichere QR-Anwesenheit, Abbruchrisiko-Erkennung und ein lokaler KI-Assistent für OFPPT-Campus.",
    summary:
      "Eine Full-Stack-Campusplattform für das marokkanische Berufsbildungsamt OFPPT. Sie ersetzt Papieranwesenheitslisten durch rotierende, HMAC-signierte QR-Codes, die Dozierende im Unterricht projizieren und Studierende über eine native Mobile-App scannen. Jeder Scan wird gegen GPS-Geofencing, Campus-WLAN-Subnetz und Geräte-Fingerprinting geprüft, sodass Proxy-Check-ins scheitern. Darauf aufbauend bildet das System die realen OFPPT-Regeln ab, erkennt gefährdete Auszubildende vor Überschreiten der Ausschlussgrenze und beantwortet Regelwerksfragen über einen vollständig lokal betriebenen KI-Assistenten.",
    role: "Full-Stack-Entwickler: Architektur, Laravel-Backend, React/Inertia-Frontend, KI-Schicht, NativePHP-Mobile-App",
    duration: "Hackathon-Sprint — OFPPT Hackathon 2026",
    team: "4 Mitwirkende",
    problem:
      "An OFPPT-Standorten wird die Anwesenheit noch auf Papier erfasst. Das Verlesen kostet die ersten zehn Minuten jeder Sitzung, Listen lassen sich leicht fälschen und Auswertungen erfolgen erst Wochen später. Zu diesem Zeitpunkt hat ein Auszubildender die Schwelle von 30 unentschuldigten Fehlstunden oft bereits überschritten und wird von den Modulprüfungen ausgeschlossen. Auch die Stundenplanung hat denselben blinden Fleck: Raum- oder Kapazitätskonflikte fallen erst auf, wenn jemand sie zufällig bemerkt.",
    solution:
      "Ein durchgängiges System für das gesamte Anwesenheitsbuch. Der projizierte QR-Code erneuert sich alle 30 Sekunden und trägt eine HMAC-SHA256-Signatur über Sitzungs-ID und Zeitstempel. Ein Scan wird nur akzeptiert, wenn Signatur, Zeitfenster, 50m-GPS-Radius oder Campus-WLAN-Subnetz sowie der eindeutige Geräte-Fingerprint stimmen. Jeder akzeptierte Scan aktualisiert in einer Transaktion Assiduitätswert, Risikostufe, Gamification und Benachrichtigungen.",
    highlights: [
      "Rotierende HMAC-SHA256-QR-Codes (30s Gültigkeit), kombiniert mit GPS-Geofencing, WLAN-Subnetz-Prüfung und Geräte-Fingerprinting.",
      "Prädiktives Risiko-Dashboard auf Basis der realen 30-Stunden-Ausschlussregel mit direkten Eskalationsaktionen pro Zeile.",
      "Vollständig lokaler KI-Assistent mit Ollama (Mistral), nomic-embed-text, Cosine-Similarity-RAG und Themen-Guardrails — ohne externe API-Aufrufe.",
      "Konfliktfreie Stundenplanverwaltung mit Raum-, Dozierenden- und Gruppenprüfung sowie mehrstufigem Genehmigungs-Workflow und Audit-Log.",
      "Begleitende NativePHP-Mobile-App für Auszubildende mit Kamera-QR-Scanner, Stundenplan, Assiduität und Nachrichten.",
    ],
    challenges: [
      {
        challenge:
          "Ein QR-Code auf dem Beamer lässt sich leicht abfotografieren und an abwesende Freunde weiterleiten.",
        solution:
          "Der Payload ist per HMAC-SHA256 signiert, rotiert alle 30 Sekunden und wird nur innerhalb von 50m GPS-Distanz oder im Campus-WLAN sowie mit eindeutigem Geräte-Fingerprint akzeptiert.",
        tradeoff:
          "Enge Zeitfenster können bei langsamer Kamera zu Fehlscans führen — dafür gibt es einen protokollierten manuellen Override für Dozierende.",
      },
      {
        challenge:
          "Anwesenheitsdaten sind regulierte Studierendendaten — externe Cloud-LLMs sind für den institutionellen Einsatz ausgeschlossen.",
        solution:
          "Die gesamte Inferenz läuft lokal über Ollama mit Mistral und nomic-embed-text inklusive eigenem RAG-Pipeline-Retrieval und rollenbasiertem Kontext.",
        tradeoff:
          "Lokales Mistral antwortet langsamer als große Cloud-Modelle, garantiert aber vollständige Datenhoheit.",
      },
      {
        challenge:
          "Ein einzelner Scan muss Assiduität, Risiko, Badges, Rangliste und Benachrichtigungen konsistent aktualisieren.",
        solution:
          "Alle Schreibvorgänge laufen in einer Datenbanktransaktion über getrennt testbare Service-Klassen statt in Controllern.",
        tradeoff:
          "Synchrone Neuberechnung erhöht die Latenz bei gleichzeitigen Scans; die Datenbank-Queue für asynchrone Verarbeitung ist bereits vorbereitet.",
      },
      {
        challenge:
          "Terminverschiebungen durch Dozierende können Doppelbelegungen bei Räumen, Lehrkräften oder Gruppen auslösen.",
        solution:
          "Ein dedizierter Konfliktlöser prüft Kollisionen vorab und serverseitig; Änderungen laufen über einen Moderations-Workflow mit Audit-Log.",
        tradeoff:
          "Genehmigungspflichtige Änderungen nehmen etwas Spontaneität, sichern aber die Verbindlichkeit des Stundenplans.",
      },
    ],
    metrics: [
      {
        label: "QR-Token-Lebensdauer",
        note: "HMAC-SHA256-signierter Payload, alle 30 Sekunden neu generiert",
      },
      {
        label: "Unabhängige Anti-Betrugs-Prüfungen",
        note: "Signatur, Zeitfenster, GPS/WLAN-Nähe und eindeutiger Geräte-Fingerprint",
      },
      {
        label: "Automatisierte Tests",
        note: "PHPUnit-Unit- und Feature-Tests für QR-Signatur, Validierung, Assiduität, RAG und Mobile-API",
      },
      {
        label: "Eloquent-Modelle",
        note: "Über 35 Migrationen hinweg — Anwesenheit, Gamification, Planung, Nachrichten, KI und Audit",
      },
      {
        label: "Rollenbasierte Ansichten",
        note: "8 Admin, 6 Dozierende, 3 Studierende, 1 Auth — alle in React 19 über Inertia",
      },
      {
        label: "Lokale KI-Inferenz",
        note: "Ollama, Mistral und nomic-embed-text laufen lokal im Campus-Netzwerk",
      },
    ],
    coverAlt: "Dozierenden-Ansicht des dynamischen QR-Codes mit Token-Countdown und Live-Scan-Feed",
    gallery: [
      {
        alt: "Admin-Dashboard mit Anwesenheitsquote, offenen Entschuldigungen und kritischen Fehlzeiten",
        caption: "Administrationsübersicht mit campusweiter Anwesenheitsquote, Moderationswarteschlange und Abbruchwarnungen.",
      },
      {
        alt: "Prädiktive Risikotabelle sortiert nach unentschuldigten Fehlstunden",
        caption: "Risiko-Tabelle entlang der 30-Stunden-Regel mit direkten Interventionsaktionen pro Zeile.",
      },
      {
        alt: "Dozierenden-Dashboard mit Tagesplan",
        caption: "Tagesansicht für Dozierende: Die Anwesenheitserfassung ist nur im jeweiligen Zeitfenster freigeschaltet.",
      },
      {
        alt: "Wöchentlicher Stundenplan-Manager",
        caption: "Stundenplan-Manager mit Gruppen-, Raum- und Dozierenden-Ansicht sowie Kollisionsprüfung.",
      },
      {
        alt: "Globale Engagement-Rangliste",
        caption: "Engagement-Rangliste aus Anwesenheit, Assiduitätsnote und Auszeichnungen.",
      },
      {
        alt: "CampusOS Login-Seite",
        caption: "Zentraler Login mit rollenbasierter Weiterleitung für Admin, Dozierende und Studierende.",
      },
      {
        alt: "Ankündigungs-Editor mit Zielgruppenwahl",
        caption: "Zielgerichtete Ankündigungen nach Gruppe, Fachrichtung oder gesamtem Campus mit Lesebestätigung.",
      },
      {
        alt: "Benutzerverzeichnis mit Rollen und Profilen",
        caption: "Verzeichnis aller 64 Konten mit Filter nach Rolle, Matrikelnummer und Gruppe.",
      },
      {
        alt: "Fehlzeiten- und Validierungstabelle",
        caption: "Fehlzeiten-Register mit Nachweisstatus, Dokumenten und Exportfunktion.",
      },
      {
        alt: "Studierenden-Dashboard mit Assiduitätsnote und QR-Scan-Aktion",
        caption: "Studierenden-Ansicht mit aktueller Assiduitätsnote, nächster Sitzung und direktem QR-Scan.",
      },
    ],
  },

  "attendanceflow-ams": {
    tagline:
      "QR-basierte Anwesenheitserfassung für Schulen mit mehrstufigem Betrugsschutz und Offline-Mobile-App.",
    summary:
      "AttendanceFlow AMS ersetzt Papierlisten und das anschließende manuelle Abtippen in Excel. Lehrkräfte projizieren einen rotierenden, HMAC-signierten QR-Code; Studierende scannen ihn per Smartphone und der Server bewertet den Scan anhand von vier Signalen (Signatur, GPS-Geofence, Campus-WLAN-Subnetz und Geräte-Fingerprint). Drumherum bieten rollenbasierte Portale für Administration, Lehrkräfte und Studierende Dashboards, Stundenplan-Änderungsanträge, digitale Entschuldigungen, Audit-Logs und CSV/PDF-Berichte.",
    role: "Full-Stack-Entwickler: Architektur, Backend, UI und Mobile-App",
    duration: "9 Monate, Okt 2025 bis Jun 2026",
    team: "Solo",
    problem:
      "Anwesenheit wird in vielen Ausbildungszentren noch auf Papier erfasst und anschließend manuell in Tabellen übertragen. Dieser manuelle Zwischenschritt kostet wöchentlich Stunden, erzeugt Übertragungsfehler und verzögert Warnungen bei kritischen Fehlzeiten um Tage.",
    solution:
      "Ein durchgängiges System, das Anwesenheit direkt an der Quelle erfasst. Ein gewichtetes Scoring-Modell (Signatur, GPS-Nähe, WLAN-Subnetz, Geräte-Fingerprint) unterscheidet zuverlässig zwischen anwesend, verspätet (zur Prüfung) und abgelehnt.",
    highlights: [
      "HMAC-SHA256-signierte QR-Tokens mit 30 Sekunden Gültigkeit, Einmal-Nonces und konfigurierbarer Uhrzeit-Toleranz.",
      "Gewichtete Vier-Faktor-Validierung mit pro Standort anpassbaren Schwellenwerten.",
      "Offline-fähige Mobile-App mit idempotenter Batch-Synchronisation über Sitzung, Student und Nonce.",
      "Drei rollenbasierte Portale hinter RBAC — 32 Controller, 106 Routen und 59 Blade-Views.",
      "Elf spezialisierte Domain-Services halten Geschäftslogik aus Controllern heraus und einzeln testbar.",
      "Genehmigungs-Workflow für Stundenplan-Änderungen inklusive vollständigem Audit-Log.",
    ],
    challenges: [
      {
        challenge:
          "Ein abfotografierter QR-Code kann an abwesende Kommilitonen geschickt werden, die ihn von zu Hause scannen.",
        solution:
          "Statt eines starren Ja/Nein-Gates bewertet ein Score Signatur (100), GPS (40), WLAN-Subnetz (30) und Geräte-Fingerprint (30). Ab 70 Punkten gilt man als anwesend, 40–69 als verspätet zur Prüfung.",
        tradeoff:
          "Gewichtung verhindert, dass einzelne schwache Sensoren (z. B. GPS in Innenräumen) ehrliche Studierende aussperren.",
      },
      {
        challenge:
          "Klassenräume haben oft instabiles Internet — die Anwesenheit darf nicht daran scheitern.",
        solution:
          "Die Mobile-App puffert Scans lokal und synchronisiert sie idempotent per Batch, sobald wieder Netz besteht.",
        tradeoff:
          "Offline-Scans nutzen die Gerätezeit, bleiben aber durch die serverseitig geprüfte 30-Sekunden-Token-Gültigkeit begrenzt.",
      },
      {
        challenge:
          "Nicht jeder Studierende hat jederzeit ein Smartphone mit funktionierender Kamera.",
        solution:
          "Jeder Token erzeugt zusätzlich einen sechsstelligen Textcode als Fallback sowie einen protokollierten manuellen Override für Lehrkräfte.",
        tradeoff:
          "Textcodes stützen sich stärker auf GPS- und WLAN-Signale; manuelle Overrides werden im Audit-Log festgehalten.",
      },
      {
        challenge:
          "Fehlzeitenquoten werden auf zahlreichen Dashboards gleichzeitig abgefragt.",
        solution:
          "Die Berechnung ist hinter einem getesteten ReportingService gekapselt, sodass Caching jederzeit ohne Controller-Änderung ergänzt werden kann.",
        tradeoff:
          "Aktuell erfolgt die Aggregation beim Lesen, was für das Pilotvolumen ausreicht.",
      },
    ],
    metrics: [
      {
        label: "QR-Token-Lebensdauer",
        note: "Rotierende HMAC-Tokens mit Einmal-Nonces",
      },
      {
        label: "Unabhängige Validierungssignale",
        note: "Signatur, GPS-Geofence, WLAN-Subnetz und Geräte-Fingerprint",
      },
      {
        label: "Automatisierte Tests",
        note: "PHPUnit-Feature- und Unit-Tests für alle QR- und Anti-Betrugs-Services",
      },
      {
        label: "Domain-Services",
        note: "Single-Responsibility-Services halten Geschäftslogik aus 32 Controllern heraus",
      },
      {
        label: "Ausgelieferte Routen",
        note: "72 Web-Routen über drei Portale plus 34 Sanctum-API-Routen",
      },
      {
        label: "Datenbank-Migrationen",
        note: "Akademische Struktur, Anwesenheit, QR-Sicherheit, Entschuldigungen und Benachrichtigungen",
      },
    ],
    coverAlt: "Administrator-Dashboard mit Anwesenheits-KPIs und Chart.js-Analysen",
    gallery: [
      {
        alt: "QR-Sitzungssteuerung mit rotierenden Tokens",
        caption: "QR-Sitzungssteuerung mit rotierenden Tokens und Textcode-Fallback.",
      },
      {
        alt: "Anwesenheitsregister mit Filtern",
        caption: "Anwesenheitsregister — filterbar nach Fachrichtung, Gruppe, Modul, Sitzung und Status.",
      },
      {
        alt: "Systemeinstellungen für Validierungsgewichte",
        caption: "Einstellungen für Campus-Koordinaten, Geofence-Radius, Gewichte und Schwellenwerte.",
      },
      {
        alt: "Warteschlange für Entschuldigungsanträge",
        caption: "Entschuldigungs-Workflow — eingereichte Nachweise prüfen und per Klick genehmigen.",
      },
      {
        alt: "Stundenplan-Verwaltungsraster",
        caption: "Stundenplanverwaltung über Gruppen und Räume hinweg.",
      },
      {
        alt: "Antrag auf Stundenplanänderung durch Lehrkraft",
        caption: "Änderungsanträge für den Stundenplan mit Admin-Freigabe.",
      },
      {
        alt: "Lehrkräfte-Dashboard mit heutigen Sitzungen",
        caption: "Lehrkräfte-Dashboard mit heutigem Tagesplan und direktem Anwesenheitsstart.",
      },
      {
        alt: "Audit-Log für Anwesenheits- und Verwaltungsaktionen",
        caption: "Audit-Log — jeder manuelle Eingriff und jede Genehmigung bleibt nachvollziehbar.",
      },
      {
        alt: "Benutzerverwaltung mit Rollenzuweisung",
        caption: "Benutzerverwaltung mit RBAC-Rollen für Admin, Lehrkräfte und Studierende.",
      },
      {
        alt: "Öffentliche Landingpage von AttendanceFlow AMS",
        caption: "Öffentliche Einstiegsseite für alle drei Benutzerrollen.",
      },
    ],
  },

  venuvibe: {
    tagline:
      "Ein Marktplatz, der Veranstaltungsorte mit Eventplanern verbindet — inklusive Buchungs- und Anbieter-Verwaltung.",
    summary:
      "Ein Full-Stack-Marktplatz zwischen Location-Inhabern und Eventplanern. Er bildet den gesamten Buchungsprozess ab und bietet Anbietern ein Admin-Panel für Inserate, Verfügbarkeiten und eingehende Anfragen.",
    role: "Full-Stack-Entwickler",
    challenges: [
      {
        challenge:
          "Gleichzeitiges Filtern nach mehreren Daten und Kategorien erforderte einen großen, voneinander abhängigen Client-State.",
        solution:
          "Entkopplung des States in eigene React-Hooks, sodass jeder Filterbereich isoliert testbar und wartbar blieb.",
      },
      {
        challenge:
          "Das Anbieter-Dashboard benötigte strikte Zugriffskontrolle ohne langsame Abfragen.",
        solution:
          "Optimierung der MySQL-Joins und gezieltes Caching auf Lese-Pfaden für schnelle Ladezeiten.",
      },
    ],
    coverAlt: "VenuVibe Event-Marktplatz mit Location-Liste und Datums-/Kategorie-Filtern",
  },

  weatherwise: {
    tagline:
      "Ein Desktop-Wetterclient, der rohe Wetter-API-Daten in eine übersichtliche Vorhersage verwandelt.",
    summary:
      "Eine Python-Desktop-Anwendung zur API-Orchestrierung. Sie löst Standorte auf, fragt einen Wetterdienst ab und stellt die Antwort in einer klaren Tkinter-Oberfläche dar.",
    role: "Entwickler",
    coverAlt: "WeatherWise Desktop-Oberfläche mit aktuellem Wetter und Vorhersage",
  },

  "personal-finance-manager": {
    tagline:
      "Budget-Tracking mit einem Dashboard, das Transaktionsdaten in klare Erkenntnisse verwandelt.",
    summary:
      "Eine Budget-Tracking-Anwendung rund um eine Dashboard-Ansicht, die Ausgabenmuster auf einen Blick visualisiert.",
    role: "Full-Stack-Entwickler",
    coverAlt: "Personal-Finance-Dashboard mit Ausgabendiagrammen und Transaktionsliste",
  },

  "farha-cultural-event-platform": {
    tagline:
      "Eine Ticketing-Plattform für einen Kulturverein mit Fokus auf Datenintegrität und sicherem Buchungsablauf.",
    summary:
      "Eine Ticketing-Lösung für einen Kulturverein mit Event-Filtern und durchgängigem Buchungsprozess — Sicherheit direkt an der Datenbankgrenze verankert.",
    role: "Full-Stack-Entwickler",
    coverAlt: "Farha Kultur-Event-Plattform mit Eventliste, Filtern und Buchungsaktion",
  },
};
