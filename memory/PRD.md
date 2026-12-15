# PRD – Zahnarztpraxis Dr. Michelbach & Team · Landing Page „Zahnimplantate“

## Original-Problemstellung
Hochwertige, vollständig ausgearbeitete Beispielseite zum Thema „Zahnimplantate / Implantologie“ als Design- und Inhaltsprototyp für die zukünftige Website der Zahnarztpraxis Dr. Michelbach & Team in Großbettlingen (Praxisübernahme geplant: Januar 2027). Vollständig deutsche Texte, Sie-Form, CI-konform (Olivgrün #575834, Sandgold #F0D99E, Weiß, Hausschrift Lato), keine erfundenen Kontaktdaten/Preise/Referenzen, Vorschauziele gekennzeichnet, responsive, barrierearm, keine Tracker, keine Datenübertragung.

## Nutzergruppen
- Patientinnen und Patienten aus Großbettlingen/Nürtingen mit fehlenden Zähnen, die Beratung zu Implantaten suchen
- Dr. Peter Michelbach (fachliche und gestalterische Abstimmung des Prototyps)

## Architektur
- Reiner statischer Frontend-Prototyp (React 19, CRA/craco, Tailwind) – bewusst ohne Backend-Formular/Datenübertragung
- Komponenten in /app/frontend/src/components/: Header, Hero, Marquee, Explainer, Situations, Planning, BoneGraft, DigitalTech, Timeline, Costs, Faq, Testimonials, Contact, Footer, Reveal (Scroll-Reveal), lib/scroll.js (Lenis-Ankersteuerung)
- Motion: framer-motion (Hero-Mask-Reveal, Scroll-Reveals, Parallax) + lenis (Smooth Scrolling), prefers-reduced-motion berücksichtigt
- Assets (Kunden-Originale): Wortmarke (Header), Signet (Footer), Portrait Dr. Michelbach (Hero), Teamfoto Sepia (Praxis)
- SEO: Titel „Zahnimplantate Großbettlingen | Dr. Michelbach & Team“, Meta-Description, genau eine H1, favicon.svg (Signet angelehnt)

## Umgesetzt (Stand: 15.12.2026)
- Kompletter Seitenaufbau A–K inkl. Breadcrumb, FAQ-Akkordeon (Tastatur via Radix), Patientenstimmen (wortgetreue Auszüge, olivgrüne Sterne auf Weiß), Kontaktbereich mit Vorschau-Hinweis, olivgrüner Footer mit Linkspalten
- Vorschauziele (Footer-Links, Impressum/Datenschutz) als Toast-Hinweis statt toter Links
- Ankündigungsleiste „Design- und Inhaltsprototyp · Praxisübernahme geplant für Januar 2027“
- Verifiziert: Desktop 1366, Tablet 768, Smartphone 375, Navigation, FAQ, Toasts, mobiles Menü
- 15.12.2026: All-on-6-Behandlungsseite unter /all-on-6 (eigener Hero mit Mask-Reveal, Konzept-Erklärung mit beschrifteter SVG-Illustration, Eignungs-Situationen, beispielhafter Ablauf, eigenes FAQ, geteilte Abschnitte Kosten/Patientenstimmen/Kontakt, eigener Seitentitel „All-on-6 Großbettlingen | Dr. Michelbach & Team“)
- 15.12.2026: React-Router eingeführt (/, /all-on-6) mit seitenübergreifender Ankernavigation (Header, Footer, Querverweise); bisherige All-on-6-Vorschau-Links auf der Implantologie-Seite führen jetzt auf die echte Seite
- Verifiziert: Beide Seiten Desktop/Mobile, FAQ-Interaktion, Querverweise in beide Richtungen, seitenübergreifende Sprungziele (#versorgung, #knochenaufbau)
- 15.12.2026: Seite „Hochwertiger Zahnersatz“ unter /hochwertiger-zahnersatz (Hero mit Mask-Reveal, Qualitätsmerkmale, Arten Krone/Brücke/Prothese mit Querverweisen, Praxislabor-Abschnitt mit Teamfoto, 5-Schritte-Ablauf, eigenes FAQ, eigener Seitentitel); Footer-Link aktiviert; verifiziert Desktop/Mobile inkl. FAQ und Cross-Links
- 15.12.2026: Seite „Professionelle Zahnreinigung“ unter /professionelle-zahnreinigung (Hero mit Mask-Reveal, PZR-Erklärung, drei Gründe mit Querverweisen zu Implantologie/Zahnersatz, 5-Schritte-Ablauf, eigenes FAQ, eigener Seitentitel); Footer-Link aktiviert
- 15.12.2026: Seite „Zahnerhalt & Zahnfüllungen“ unter /zahnerhalt-zahnfuellungen (Hero mit Mask-Reveal und Portrait, drei Grundsätze des Zahnerhalts, drei Themenfelder mit Querverweisen zu Zahnersatz/Implantologie/PZR, 5-Schritte-Ablauf Füllungsbehandlung, eigenes FAQ, eigener Seitentitel); Footer-Link aktiviert
- 15.12.2026: Seite „Aligner“ unter /aligner (Hero mit Mask-Reveal, Aligner-Erklärung, drei Eignungsfelder inkl. ehrlicher Grenzen mit Querverweis zur digitalen Planung, 5-Schritte-Ablauf, eigenes FAQ, eigener Seitentitel); Footer-Link aktiviert – alle sechs geplanten Behandlungsseiten sind jetzt verlinkt
- 15.12.2026: „Für Sie“-Seite „Angstpatienten“ unter /angstpatienten (Hero mit Teamfoto, drei Grundsätze, drei Bausteine, hervorgehobene Patientenstimme Andreas Krauß als „Auszug“ mit 5 Sternen, 5-Schritte-Weg, eigenes FAQ, eigener Seitentitel); Header-Navigation „Für Sie“ und Footer-Link führen jetzt auf die echte Seite
- 15.12.2026: Seite „Kinder & Familien“ unter /kinder-familien (Hero mit Teamfoto, drei Grundsätze, drei Begleitungsfelder mit Querverweisen zu PZR/Angstpatienten, 5-Schritte-Ablauf erster Besuch, eigenes FAQ mit Querverweisen, eigener Seitentitel); Footer-Link aktiviert – Bereich „Für Sie“ vollständig
- 15.12.2026: Geteilter Kosten-Abschnitt von „Implantatversorgung“ auf behandlungsneutralen Text verallgemeinert (gilt jetzt auf allen Seiten korrekt)
- 15.12.2026: Drei Praxis-Seiten ergänzt: „Dr. Michelbach & Team“ (/praxis-team: Werte, Team, Januar-2027-Banner, Patientenstimmen), „Praxislabor & Partnerlabore“ (/praxislabor: drei Vorteile, Anwendungsfelder mit Querverweisen, FAQ) und „Digitale Zahnmedizin“ (/digitale-zahnmedizin: 3D-Bildgebung/Scanner/Planung ehrlich eingeordnet, FAQ ohne Technik-Versprechen); Footer-Spalte „Unsere Praxis“ und Header-Navigation führen jetzt auf echte Seiten
- 15.12.2026: Echte Praxisdaten eingepflegt (Ulmenweg 1, 72663 Großbettlingen · 07022 47 379 · praxis@dr-michelbach.de · Anfahrt via Google Maps) im Kontaktbereich und Footer; funktionsfähiges Kontaktformular (POST /api/contact: Validierung, Rate-Limit 3/10 min, Speicherung in MongoDB, E-Mail an praxis@dr-michelbach.de via Emergent Managed Email, Erfolgs-/Fehlerzustände, 24h-Rückmeldungstext); Öffnungszeiten NICHT geliefert – bewusst weggelassen

## Backlog
- P0: Fachliche Prüfung der medizinischen Aussagen (v. a. Knochenaufbau mit Eigenblut, All-on-6) durch Dr. Michelbach vor Veröffentlichung
- P0: Öffnungszeiten nachreichen; Impressum/Datenschutz nach Praxisübernahme
- P1: Startseite
- P1: Ratgeber-Bereich (Übersicht + Artikel)
- 15.12.2026: Rechtsseiten als Entwürfe ergänzt: /impressum (DDG-Angaben, Kontakt, Verantwortlicher, berufsrechtliche Angaben und USt-IdNr. als markierte Felder „folgt“) und /datenschutz (Verantwortlicher, Kontaktformular, Hosting/Logs, externe Links, Betroffenenrechte, Speicherdauer); beide mit Entwurfs-Hinweisbox; Footer-Links Impressum/Datenschutz führen jetzt auf echte Seiten
- 15.12.2026: Ratgeber-Bereich ergänzt: Übersicht /ratgeber mit drei Artikeln (Implantate-Fragen, Zahnarztangst-Tipps, Implantate-Pflege), datengetriebene Artikeldetailseiten /ratgeber/:slug (Breadcrumb, Lesezeit, Stand, Querverweise, Hinweis „ersetzt keine Beratung“, Redirect bei unbekanntem Slug); Header- und Footer-Link „Ratgeber“ aktiv – keine Vorschau-Toasts mehr vorhanden
- 15.12.2026: Öffnungszeiten im Footer ergänzt – als „(Platzhalter)“ gekennzeichnete Dummy-Zeiten (Mo/Di/Do 08–18, Mi/Fr 08–13 Uhr), echte Zeiten folgen
- 15.12.2026: Header-Navigation mit aufklappbaren Untermenüs (Desktop: Klick auf Pfeil öffnet Dropdown, Schließen per Maus-raus/Escape; Mobil: Akkordeon mit „Übersicht“-Einstieg); alle Unterseiten direkt erreichbar
- OFFEN (Rückfrage an Auftraggeber): gewünschter neuer Text für die erste Subheadline der 6 Leistungsseiten
- 15.12.2026: Subheadlines (Zeile oberhalb der H1) auf allen sechs Leistungsseiten exakt nach Vorgabe ersetzt: PZR „Wo die Zahnbürste an ihre Grenzen kommt“, Implantologie „Wie lässt sich meine Zahnlücke schließen?“, All-on-6 „Wenn alle Zähne eines Kiefers fehlen“, Zahnersatz „Krone, Brücke oder Prothese – was passt zu mir?“, Zahnerhalt „Wie lässt sich mein Zahn erhalten?“, Aligner „Zähne begradigen mit transparenten Schienen“; mobil auf 375 px geprüft (vollständig sichtbar, sauberer Umbruch)
- 15.12.2026: Datenschutzerklärung durch Original von dr-michelbach.de (Stand November 2026) ersetzt – 8 Abschnitte wortgetreu (Verantwortlicher, Hosting Squarespace, Cookies/Einwilligung, Kontaktaufnahme, reCAPTCHA, externe Links, Betroffenenrechte, Änderungen); YouTube-Verweis weggelassen (auf Prototyp nicht vorhanden); Hinweisbox weist darauf hin, dass Hosting/Cookie-Banner/Spamschutz an die finale Plattform anzupassen sind
- 15.12.2026: Alle Hinweise auf Praxisübernahme/Januar 2027/Prototyp-Status entfernt (Startseite, Team-Seite Hero+About, Header-Hinweisleiste komplett gestrichen, Kontakt, Impressum, Footer-„Design-Prototyp“, Legal-Entwurfshinweis, Vorschau-Toast); Texte in Gegenwartsform umformuliert („Willkommen bei Dr. Peter Michelbach und seinem Team am Ulmenweg“ etc.)
- 15.12.2026: Startseite unter „/“ mit Video-Hero (Praxis-Rundgang, 34 s, 1080p, selbst gehostet als /praxis-hero-video.mp4 aus dem Squarespace-HLS-Stream der bisherigen Website übernommen, da YouTube-Einbettung mit Error 153 blockiert), Behandlungsüberblick (6 Leistungen), Team-Teaser, Patientenstimmen, Kontakt; Implantologie-Seite umgezogen nach /zahnimplantate, alle internen Verweise und „Startseite“-Breadcrumbs (12 Dateien) angepasst; Seitentitel „Zahnarzt Großbettlingen | Dr. Michelbach & Team“
- P2: Original-Logo als SVG/PNG mit Transparenz einsetzen (Austausch vorbereitet), Terminbuchung nach Eröffnung
