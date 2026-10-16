import { Reveal } from "@/components/Reveal";

const STEPS = [
    {
        testid: "planning-step-1",
        title: "Persönliche Wünsche und Ausgangssituation besprechen",
        text: "Am Anfang steht ein ruhiges Gespräch: Was wünschen Sie sich, was belastet Sie, welche Erfahrungen bringen Sie mit?",
    },
    {
        testid: "planning-step-2",
        title: "Befund und notwendige Diagnostik erheben",
        text: "Wir untersuchen Zähne, Zahnfleisch und Kieferknochen sorgfältig – sofern erforderlich unterstützt durch dreidimensionale Bildgebung.",
    },
    {
        testid: "planning-step-3",
        title: "Möglichkeiten und Alternativen erläutern",
        text: "Sie erfahren verständlich, welche Versorgungen infrage kommen – einschließlich ihrer Grenzen und der Alternativen ohne Implantat.",
    },
    {
        testid: "planning-step-4",
        title: "Individuellen Behandlungs- und Kostenplan besprechen",
        text: "Erst wenn alle Fragen geklärt sind, erhalten Sie Ihren persönlichen Plan – und entscheiden in Ruhe, ob und wie es weitergeht.",
    },
];

export const Planning = () => (
    <section id="beratung" data-testid="planning-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                <div className="lg:col-span-5">
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            So arbeiten wir
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Individuelle Planung und Beratung
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Keine Implantatbehandlung gleicht der anderen. Deshalb nehmen wir uns Zeit für eine
                            Entscheidung, die zu Ihnen passt – Schritt für Schritt.
                        </p>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <blockquote className="mt-10 rounded-[1.5rem] bg-[#FBF5E6] border border-[#E5CD8E]/60 p-7 sm:p-9">
                            <p className="text-xl sm:text-2xl font-light text-[#575834] leading-snug">
                                „Natürliche Zähne erhalten wir, wann immer es medizinisch sinnvoll ist.“
                            </p>
                            <p className="mt-4 text-sm text-[#52544D] leading-relaxed">
                                Zahnerhalt hat für uns Vorrang. Ein Implantat empfehlen wir erst, wenn es die
                                passende Lösung für Ihre Situation ist.
                            </p>
                        </blockquote>
                    </Reveal>
                </div>

                <div className="lg:col-span-7">
                    <ol className="relative space-y-10 before:absolute before:left-[1.4rem] before:top-3 before:bottom-3 before:w-px before:bg-[#F0D99E]">
                        {STEPS.map((s, i) => (
                            <Reveal as="li" key={s.testid} delay={i * 0.08} className="relative pl-16 sm:pl-20">
                                <span
                                    data-testid={s.testid}
                                    aria-hidden="true"
                                    className="absolute left-0 top-0 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border-2 border-[#F0D99E] text-[#575834] font-bold"
                                >
                                    {i + 1}
                                </span>
                                <h3 className="text-lg sm:text-xl font-bold text-[#1C1D1A] leading-snug">
                                    {s.title}
                                </h3>
                                <p className="mt-2 text-[#52544D] leading-relaxed">{s.text}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    </section>
);
