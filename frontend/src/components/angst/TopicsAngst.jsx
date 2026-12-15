import { Reveal } from "@/components/Reveal";

const STEPS = [
    {
        nr: "01",
        testid: "angst-step-kennenlernen",
        title: "Das erste Gespräch – ohne Behandlung",
        text: "Lernen Sie uns in Ruhe kennen: Wir besprechen Ihre Erfahrungen und Sorgen, schauen uns die Praxis gemeinsam an – behandelt wird an diesem Termin nichts.",
    },
    {
        nr: "02",
        testid: "angst-step-tempo",
        title: "Behandlung in Ihrem Tempo",
        text: "Pausen sind jederzeit möglich und ausdrücklich erwünscht. Wir planen Termine großzügig, damit nichts überstürzt werden muss.",
    },
    {
        nr: "03",
        testid: "angst-step-begleitung",
        title: "Begleitung auf Wunsch",
        text: "Bringen Sie gern eine Vertrauensperson mit – vom ersten Gespräch bis zur Behandlung. Was Ihnen Sicherheit gibt, planen wir mit ein.",
    },
];

export const TopicsAngst = () => (
    <section
        id="ablauf-angst"
        data-testid="topicsangst-section"
        className="py-20 lg:py-32 bg-[#FDFCF7]"
        tabIndex={-1}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Schritt für Schritt
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    So gestalten wir Ihren Weg in die Praxis
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Drei Bausteine, die vielen unserer Patientinnen und Patienten helfen – individuell an Ihre
                    Situation angepasst.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16">
                {STEPS.map((s, i) => (
                    <Reveal key={s.nr} delay={i * 0.08}>
                        <article
                            data-testid={s.testid}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                        >
                            <div className="md:col-span-2">
                                <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                    {s.nr}
                                </span>
                            </div>
                            <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                {s.title}
                            </h3>
                            <p className="md:col-span-6 text-[#52544D] leading-relaxed">{s.text}</p>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
