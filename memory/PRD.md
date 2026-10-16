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

## Umgesetzt (Stand: 16.10.2026)
- Kompletter Seitenaufbau A–K inkl. Breadcrumb, FAQ-Akkordeon (Tastatur via Radix), Patientenstimmen (wortgetreue Auszüge, olivgrüne Sterne auf Weiß), Kontaktbereich mit Vorschau-Hinweis, olivgrüner Footer mit Linkspalten
- Vorschauziele (All-on-6, Footer-Links, Impressum/Datenschutz) als Toast-Hinweis statt toter Links
- Ankündigungsleiste „Design- und Inhaltsprototyp · Praxisübernahme geplant für Januar 2027“
- Verifiziert: Desktop 1366, Tablet 768, Smartphone 375, Navigation, FAQ, Toasts, mobiles Menü

## Backlog
- P0: Fachliche Prüfung der medizinischen Aussagen (v. a. Knochenaufbau mit Eigenblut) durch Dr. Michelbach vor Veröffentlichung
- P0: Echte Kontaktdaten, Adresse, Öffnungszeiten, Impressum/Datenschutz nach Praxisübernahme
- P1: Weitere Behandlungsseiten (All-on-6, PZR, Zahnersatz, Zahnerhalt, Aligner), Startseite
- P1: Ratgeber-Bereich, „Für Sie“-Seiten (Kinder & Familien, Angstpatienten)
- P2: Original-Logo als SVG/PNG mit Transparenz einsetzen (Austausch vorbereitet), Terminbuchung nach Eröffnung
