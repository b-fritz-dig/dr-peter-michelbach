import { Clock, MessageSquareText, Hand } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const BLOCKS = [
    {
        icon: Clock,
        title: "Zeit und Ruhe",
        text: "Bei uns beginnt kein Termin im Behandlungsstuhl, sondern im Gespräch. Wir nehmen uns Zeit für Ihre Sorgen – ohne Zeitdruck und ohne Vorwürfe, egal wie lange Ihr letzter Besuch zurückliegt.",
    },
    {
        icon: MessageSquareText,
        title: "Verständlich vorab",
        text: "Angst wächst dort, wo man nicht weiß, was passiert. Deshalb erklären wir jeden Schritt, bevor er beginnt – in klaren Worten und mit Raum für Ihre Fragen.",
    },
    {
        icon: Hand,
        title: "Sie behalten die Kontrolle",
        text: "Wir vereinbaren vor jeder Behandlung ein klares Abbruchsignal, etwa eine Handbewegung. Sobald Sie es zeigen, halten wir sofort inne – die Kontrolle liegt bei Ihnen.",
    },
];

export const ConceptAngst = () => (
    <section
        id="so-arbeiten-wir"
        data-testid="conceptangst-section"
        className="py-20 lg:py-32 bg-white"
        tabIndex={-1}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    So arbeiten wir
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Was Behandlung für Angstpatienten bei uns bedeutet
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Zahnarztangst ist weit verbreitet – und kein Grund zur Scham. Drei Grundsätze helfen
                    unseren Patientinnen und Patienten, den Weg in die Praxis zu finden.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
                {BLOCKS.map((b, i) => (
                    <Reveal key={b.title} delay={i * 0.08}>
                        <div data-testid={`conceptangst-block-${i}`} className="border-t-2 border-[#F0D99E] pt-7">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FBF5E6] border border-[#E5CD8E]/60 text-[#575834]">
                                <b.icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#1C1D1A] leading-snug">
                                {b.title}
                            </h3>
                            <p className="mt-2 text-[#52544D] text-[0.95rem] leading-relaxed">{b.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
