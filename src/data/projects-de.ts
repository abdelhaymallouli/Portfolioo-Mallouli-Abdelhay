import type {
  ArchitectureNode,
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
  stackExtras?: string[];
  architecture?: ArchitectureNode[];
  challenges?: ProjectChallenge[];
  metrics?: Array<Pick<ProjectMetric, "label" | "note">>;
  headline?: [string, string];
  coverAlt?: string;
  coverCaption?: string;
  gallery?: Array<{ alt: string; caption?: string }>;
}

export const PROJECTS_DE: Record<string, LocalizedProjectCopy> = {
  "restaurant-of-tangier": {
    headline: ["Restaurants", "in Tanger."],
    tagline: "Restaurants in Tanger finden, Spezialitäten entdecken und die Karte öffnen.",
    summary: "Für Tanger habe ich ein Restaurantverzeichnis mit einer öffentlichen Suche und einem Verwaltungsbereich entwickelt. Adressen und Kartenlinks lassen sich dort direkt ändern.",
    role: "Full-Stack-Entwickler",
    highlights: [
      "Die Restaurantliste und die Detailseiten nutzen dieselbe Express-API.",
      "Die Detailseite lädt das Restaurant anhand der ID in der URL.",
      "Im Verwaltungsbereich lassen sich Einträge hinzufügen, ändern und löschen. Der Server speichert jede Änderung in einer JSON-Datei.",
    ],
    coverAlt: "Restaurantsuche vor der Küste von Tanger bei Sonnenuntergang",
    gallery: [{ alt: "Formular und durchsuchbare Restaurantliste mit Funktionen zum Bearbeiten und Löschen" }],
  },
  "world-haven-book-store": {
    headline: ["Eine Buchhandlung", "für Leser."],
    tagline: "Bücher nach Kategorie entdecken, eine Leseliste anlegen und gelesene Titel markieren.",
    summary: "Ich habe eine Buchhandlung entwickelt, in der Leser nach Titeln suchen, Zusammenfassungen lesen und ähnliche Bücher entdecken können. Die Leseliste bleibt ohne Konto im selben Browser gespeichert.",
    role: "Frontend-Entwickler",
    highlights: [
      "Katalog und Detailseiten laden ihre Daten aus derselben JSON-Datei.",
      "Die Detailseite schlägt weitere Bücher derselben Kategorie vor.",
      "Die Wunschliste und der Lesestatus werden getrennt in localStorage gespeichert.",
    ],
    coverAlt: "WordHaven mit Leseliste, Empfehlungen der Woche und Bücherkatalog",
  },
  "personal-management-system": {
    headline: ["Aufgaben", "in C#."],
    tagline: "Eine C#-Konsolenanwendung mit .NET 10 für Aufgaben, Prioritäten und Fristen.",
    summary: "Das Dashboard zeigt erledigte, offene und überfällige Aufgaben. Ich kann nach Kategorien filtern, Titel und Beschreibungen durchsuchen und nach einem Neustart mit meiner Liste weiterarbeiten.",
    role: "Ich habe die Konsole, die Aufgabenlogik und den JSON-Speicher entwickelt und die Regeln und das Repository mit xUnit getestet.",
    highlights: [
      "LINQ sortiert offene Aufgaben nach Priorität und überfällige Aufgaben nach Fälligkeitsdatum.",
      "Heute fällige, erledigte und undatierte Aufgaben gelten nicht als überfällig.",
      "Beim Laden der JSON-Datei erkennt das Repository ungültige oder doppelte IDs.",
    ],
    challenges: [{
      title: "Wie teste ich Fristen, ohne meine Aufgabendatei zu ändern?",
      challenge: "Wenn ein Test eine Aufgabe abschließt, muss meine eigene Liste unverändert bleiben.",
      solution: "TaskManager erhält ein ITaskRepository über den Konstruktor. Für die Fachlogik nutze ich ein Test-Repository. Separate xUnit-Tests speichern Änderungen in JSON und öffnen die Datei erneut.",
      tradeoff: "Das Test-Repository erkennt keine Dateifehler. Leere Dateien, fehlerhaftes JSON und doppelte IDs prüfe ich daher direkt mit dem JSON-Repository.",
    }],
    coverAlt: "Konsolenansicht mit offenen, erledigten und überfälligen Beispielaufgaben",
  },
  "campusos-smart-campus-ofppt": {
    architecture: [
      { layer: "QR-Scan", detail: "Die NativePHP-App scannt den Code im Kursraum und sendet die Anmeldung an Laravel." },
      { layer: "Anwesenheit", detail: "Laravel prüft die Anmeldung und berechnet, wie sich Fehlstunden auf die Prüfungszulassung auswirken." },
      { layer: "Dashboard", detail: "Inertia übergibt die Ergebnisse an React. Lernende und Lehrkräfte sehen dieselben Daten in unterschiedlichen Ansichten." },
      { layer: "Campus-Assistent", detail: "Ein lokales Mistral-Modell nutzt Dokumente und Daten, auf die die angemeldete Person zugreifen darf." },
    ],
    highlights: [
      "Laravel prüft den wechselnden QR-Code, das Gerät und den Standort oder das Campusnetz.",
      "Das Dashboard zeigt Lehrkräften auffällige Fehlzeiten zur Prüfung an.",
      "Ollama führt den Assistenten lokal mit Mistral aus.",
    ],
    headline: ["Anwesenheit", "präzise erfasst."],
    coverAlt: "CampusOS Plattform für Campus-Management und Anwesenheitserfassung",
    tagline:
      "CampusOS prüft Anwesenheiten, erkennt gefährdete Lernende und beantwortet Fragen mit einer lokal betriebenen KI.",
    summary: "Unser vierköpfiges Team entwickelte beim OFPPT Hackathon 2026 einen Prototyp. Lernende und Lehrkräfte können Fehlzeiten einsehen, bevor die Prüfungszulassung gefährdet ist.",
    role: "Ich arbeitete am Laravel-Backend, der Oberfläche mit React und Inertia, dem lokalen KI-Assistenten und der NativePHP-App.",
    duration: "Hackathon-Sprint — OFPPT Hackathon 2026",
    team: "4 Mitwirkende",
    problem:
      "Papierlisten kosteten die ersten zehn Minuten des Unterrichts. Oft wurden Fehlstunden erst Wochen später addiert, manchmal erst nach Überschreiten der 30-Stunden-Grenze. Außerdem konnten andere für Abwesende unterschreiben.",
    solution:
      "Lehrkräfte projizieren einen signierten QR-Code, der alle 30 Sekunden wechselt. CampusOS prüft Zeitfenster, Standort oder Campusnetz und Gerät. Der Eintrag löst bei Bedarf Warnungen und Benachrichtigungen aus.",
    challenges: [
      {
        title: "Anwesenheit verifizieren",
        challenge:
          "Ein QR-Code auf dem Beamer lässt sich leicht abfotografieren und an abwesende Freunde weiterleiten.",
        solution:
          "Der Payload ist per HMAC-SHA256 signiert, rotiert alle 30 Sekunden und wird nur innerhalb von 50m GPS-Distanz oder im Campus-WLAN sowie mit eindeutigem Geräte-Fingerprint akzeptiert.",
        tradeoff:
          "Enge Zeitfenster können bei langsamer Kamera zu Fehlscans führen — dafür gibt es einen protokollierten manuellen Override für Dozierende.",
      },
      {
        title: "Studierendendaten auf dem Campus schützen",
        challenge:
          "Anwesenheitsdaten sind regulierte Studierendendaten — externe Cloud-LLMs sind für den institutionellen Einsatz ausgeschlossen.",
        solution:
          "Die gesamte Inferenz läuft lokal über Ollama mit Mistral und nomic-embed-text inklusive eigenem RAG-Pipeline-Retrieval und rollenbasiertem Kontext.",
        tradeoff:
          "Lokales Mistral antwortet langsamer als große Cloud-Modelle, garantiert aber vollständige Datenhoheit.",
      },
      {
        title: "Datensätze nach einem Scan aktualisieren",
        challenge:
          "Ein einzelner Scan muss Assiduität, Risiko, Badges, Rangliste und Benachrichtigungen konsistent aktualisieren.",
        solution:
          "Alle Schreibvorgänge laufen in einer Datenbanktransaktion über getrennt testbare Service-Klassen statt in Controllern.",
        tradeoff:
          "Synchrone Neuberechnung erhöht die Latenz bei gleichzeitigen Scans; die Datenbank-Queue für asynchrone Verarbeitung ist bereits vorbereitet.",
      },
      {
        title: "Terminkonflikte verhindern",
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
    architecture: [
      { layer: "Android-App", detail: "NativePHP erfasst QR-Code und Standort. Ohne Verbindung speichert die App die Anmeldung für später." },
      { layer: "Prüfung", detail: "Laravel prüft Token, Standort, Netzwerk und Gerät. Aus den Ergebnissen ergibt sich der Status anwesend, verspätet oder abgelehnt." },
      { layer: "Speicherung", detail: "Beim Synchronisieren filtert der Dienst doppelte Anmeldungen vor dem Speichern heraus." },
      { layer: "Tests", detail: "PHPUnit prüft abgelaufene Codes, Standortgrenzen und die Berechnung des Gesamtergebnisses." },
    ],
    highlights: [
      "Laravel-Dienste prüfen das QR-Token und bewerten jede Anmeldung.",
      "Offline erfasste Scans warten in einer Warteschlange. Beim Abgleich werden Duplikate entfernt.",
      "Mitarbeitende prüfen Entschuldigungen und exportieren Anwesenheitsdaten als CSV.",
    ],
    headline: ["Anwesenheit", "in Echtzeit."],
    tagline:
      "Lehrkräfte starten eine QR-Sitzung. Lernende melden sich per Smartphone an und reichen Entschuldigungen in der App ein.",
    summary:
      "Ich habe AttendanceFlow entwickelt, damit Lehrkräfte die Anwesenheit nur einmal erfassen müssen. Ein Scan aktualisiert das Klassenbuch. Über dieselbe Plattform können Lehrkräfte Fehlzeiten, Nachweise und Stundenplanänderungen prüfen.",
    role: "Ich habe die Architektur entworfen und das Backend, die Weboberfläche und die mobile App entwickelt.",
    duration: "9 Monate, Okt 2025 bis Jun 2026",
    team: "Solo",
    problem:
      "Lehrkräfte erfassten die Anwesenheit auf Papier und übertrugen die Daten in Tabellen. Dabei entstanden Fehler und es war schwer zu erkennen, wer Unterstützung brauchte.",
    solution:
      "Die Lehrkraft startet eine Sitzung und projiziert einen wechselnden QR-Code. Das System prüft Sitzung, Gerät und Standort. Lehrkräfte können Ausnahmen prüfen und die Verwaltung kann die Daten als CSV oder PDF exportieren.",
    challenges: [
      {
        title: "Geteilte QR-Codes erkennen",
        challenge:
          "Ein abfotografierter QR-Code kann an abwesende Kommilitonen geschickt werden, die ihn von zu Hause scannen.",
        solution:
          "Der Server prüft zuerst die Signatur. Anschließend bewertet er Standort, Campus-WLAN und Gerätekennung. In Grenzfällen prüft eine Lehrkraft den Scan.",
        tradeoff:
          "Gewichtung verhindert, dass einzelne schwache Sensoren (z. B. GPS in Innenräumen) ehrliche Studierende aussperren.",
      },
      {
        title: "Anwesenheit offline erfassen",
        challenge:
          "Klassenräume haben oft instabiles Internet — die Anwesenheit darf nicht daran scheitern.",
        solution:
          "Die Mobile-App puffert Scans lokal und synchronisiert sie idempotent per Batch, sobald wieder Netz besteht.",
        tradeoff:
          "Offline-Scans nutzen die Gerätezeit, bleiben aber durch die serverseitig geprüfte 30-Sekunden-Token-Gültigkeit begrenzt.",
      },
      {
        title: "Check-in ohne Kamera ermöglichen",
        challenge:
          "Nicht jeder Studierende hat jederzeit ein Smartphone mit funktionierender Kamera.",
        solution:
          "Jeder Token erzeugt zusätzlich einen sechsstelligen Textcode als Fallback sowie einen protokollierten manuellen Override für Lehrkräfte.",
        tradeoff:
          "Textcodes stützen sich stärker auf GPS- und WLAN-Signale; manuelle Overrides werden im Audit-Log festgehalten.",
      },
      {
        title: "Fehlzeiten berechnen",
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

  "youss-pub": {
    tagline: "Zweisprachiger Produktkatalog mit Angebotsanfrage für eine Druckerei in Tanger.",
    summary: "Kunden wählen ein Produkt, konfigurieren den Druckauftrag und erhalten eine erste Preisschätzung. Die Druckerei prüft die Anfrage und bestätigt das Angebot.",
    role: "Ich entwickelte den Produktkatalog, die Preisanzeige und das Anfrageformular mit Vue und TypeScript.",
    highlights: [
      "Vue Router gibt jedem Produkt eine eigene Seite. Vue I18n verwaltet französische und englische Texte.",
      "Beim Build rendert Vite öffentliche Seiten vor. Der Katalog ist schon vor dem Start von Vue lesbar.",
      "VeeValidate prüft die Formularfelder anhand von Zod-Schemas."
    ],
    headline: [
      "Vom Druckauftrag",
      "zum Angebot."
    ],
    coverAlt: "Startseite von Youss Pub mit Druckmaschine und Angebotsanfrage",
    gallery: [
      {
        alt: "Produktkatalog mit Filtern"
      },
      {
        alt: "Anfrageformular und Kontaktdaten der Druckerei"
      }
    ]
  },
  "dr-laila-khairane": {
    tagline: "Eine Praxiswebsite, auf der Patienten Behandlungen entdecken und Termine anfragen können.",
    summary: "Die Website der Zahnarztpraxis in Tanger bündelt Behandlungen, Öffnungszeiten und Anfahrt. Patienten können einen Termin anfragen, anrufen oder per WhatsApp Kontakt aufnehmen.",
    role: "Ich entwickelte die responsive Next.js-Website und das Formular für Terminanfragen.",
    highlights: [
      "React-Komponenten gliedern Behandlungen, Praxisgalerie und Kontaktmöglichkeiten auf einer Seite.",
      "Das Formular erfasst die gewünschte Behandlung, den Tag und ein Zeitfenster.",
      "Direkte Links öffnen WhatsApp, die Telefon-App oder die Wegbeschreibung zur Praxis."
    ],
    headline: [
      "Zahnarztpraxis",
      "in Tanger."
    ],
    coverAlt: "Startseite der Praxis von Dr. Laila Khairane mit Termin- und WhatsApp-Schaltflächen",
    gallery: [
      {
        alt: "Behandlungsübersicht der Zahnarztpraxis"
      },
      {
        alt: "Terminanfrage mit Zeitfenstern und Praxisinformationen"
      }
    ]
  },
  venuvibe: {
    stackExtras: ["Agile Entwicklung", "Komponentenarchitektur", "Zustandsverwaltung"],
    highlights: [
      "React-Hooks trennen Datums- und Kategoriefilter.",
      "Das PHP-Backend lädt Angebote und Buchungsanfragen aus MySQL.",
      "Anbieter verwalten verfügbare Termine und beantworten Anfragen im Dashboard.",
    ],
    headline: ["Raum finden.", "Event planen."],
    tagline:
      "Veranstalter finden und buchen Räume. Anbieter verwalten Anfragen und freie Termine.",
    summary: "Veranstalter suchen nach passenden Räumen und senden eine Anfrage. Die Anbieter sehen diese zusammen mit ihren verfügbaren Terminen.",
    role: "Full-Stack-Entwickler",
    challenges: [
      {
        title: "Datums- und Kategoriefilter kombinieren",
        challenge:
          "Wer das Datum ändert, möchte die ausgewählten Kategorien behalten.",
        solution:
          "Ich habe Datum und Kategorien in getrennten React-Hooks verwaltet. So kann ich beide Filter unabhängig voneinander ändern und testen.",
      },
      {
        title: "Das Dashboard schneller laden",
        challenge:
          "Anbieter rufen dieselben Räume und Anfragen mehrmals am Tag auf. Die wiederholten Abfragen verlangsamten das Dashboard.",
        solution:
          "Ich habe die MySQL-Joins angepasst und häufig angefragte Daten zwischengespeichert.",
      },
    ],
    coverAlt: "VenuVibe Event-Marktplatz mit Location-Liste und Datums-/Kategorie-Filtern",
  },

  weatherwise: {
    stackExtras: ["Tkinter", "Requests", "Geopy", "API-Anbindung", "Fehlerbehandlung", "Objektorientierte Programmierung"],
    highlights: [
      "Geopy übersetzt den Ortsnamen für die Wetterabfrage in Koordinaten.",
      "Der Python-Client sendet die Koordinaten mit Requests an den Wetterdienst.",
      "Tkinter zeigt alle Messwerte zusammen an, damit sich Wind und Temperatur auf einen Blick ablesen lassen.",
    ],
    headline: ["Das Wetter", "auf einen Blick."],
    tagline:
      "Temperatur, Luftfeuchtigkeit, Wind und Luftdruck für eine Stadt in einem Desktopfenster.",
    summary: "Ich wollte das Wetter mit einer einzigen Suche abrufen. Wer einen Ortsnamen eingibt, erhält die aktuellen Messwerte für die zugehörigen Koordinaten.",
    role: "Entwickler",
    coverAlt: "WeatherWise Desktop-Oberfläche mit aktuellem Wetter und Vorhersage",
  },

  "personal-finance-manager": {
    stackExtras: ["MVC-Architektur", "Datenvisualisierung", "CRUD-Operationen"],
    highlights: [
      "PHP verarbeitet Buchungen und speichert Einnahmen und Ausgaben in MySQL.",
      "Das Dashboard gruppiert die Ausgaben nach Kategorien.",
      "Chart.js stellt die Summen neben den letzten Buchungen dar.",
    ],
    headline: ["Deine Ausgaben", "im Blick."],
    tagline:
      "Einnahmen und Ausgaben erfassen und die Kosten nach Kategorie in Diagrammen vergleichen.",
    summary:
      "Das Dashboard fasst einzelne Buchungen zu einer Monatsübersicht zusammen. Die Aufteilung nach Kategorien zeigt, wofür das Geld ausgegeben wurde.",
    role: "Full-Stack-Entwickler",
    coverAlt: "Personal-Finance-Dashboard mit Ausgabendiagrammen und Transaktionsliste",
  },

  "farha-cultural-event-platform": {
    stackExtras: ["PHP 8 (OOP)", "Vorbereitete PDO-Anweisungen", "Bcrypt-Authentifizierung", "Relationale Datenbanken", "Page-Controller-Muster"],
    highlights: [
      "PHP-Controller verarbeiten die Veranstaltungssuche und Ticketreservierungen.",
      "Besucher können für ihre Buchung eine Rechnung herunterladen.",
      "Die Datenschicht nutzt vorbereitete PDO-Anweisungen für MySQL-Abfragen.",
    ],
    headline: ["Ein Ticket für", "lokale Kultur."],
    tagline:
      "Kulturveranstaltungen entdecken, Tickets buchen und Rechnungen herunterladen.",
    summary: "Der Kulturverein Farha bietet seinen Besuchern eine Veranstaltungssuche, Ticketreservierungen und Rechnungen zum Herunterladen.",
    role: "Full-Stack-Entwickler",
    coverAlt: "Farha Kultur-Event-Plattform mit Eventliste, Filtern und Buchungsaktion",
  },
};
