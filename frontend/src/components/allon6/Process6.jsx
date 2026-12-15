import { Reveal } from "@/components/Reveal";

const STEPS = [
    { title: "Beratung und Planung", text: "Gespräch, Befund und – sofern erforderlich – dreidimensionale Diagnostik." },
    { title: "Gegebenenfalls vorbereitende Behandlung", text: "Zum Beispiel die Entfernung nicht erhaltungsfähiger Zähne oder ein Knochenaufbau." },
    { title: "Implantation", text: "Sechs Implantate werden in den Kieferknochen eingesetzt." },
    { title: "Einheilung", text: "Die Implantate verwachsen in Ruhe mit dem Knochen. In bestimmten Fällen ist eine feste provisorische Versorgung möglich – das hängt von Ihren individuellen Voraussetzungen ab." },
    { title: "Definitive Versorgung", text: "Ihre Brücke wird individuell angefertigt und auf den Implantaten befestigt." },
    { title: "Nachsorge", text: "Regelmäßige Kontrollen und professionelle Reinigung begleiten Ihre Versorgung." },
];

export const Process6 = () => (
    <section
        id="ablauf-6"
        data-testid="process6-section"
        className="py-20 lg:py-32 bg-[#575834] text-white"
        tabIndex={-1}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#F0D99E] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Beispielhafter Ablauf
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-snug">
                    Der Weg zu Ihrer All-on-6-Versorgung
                </h2>
                <p className="mt-4 text-[#D2D3C4] leading-relaxed">
                    Dieser Ablauf ist ein Beispiel: Wir passen jeden Schritt individuell an Ihre Situation an –
                    ohne feste Zeit- oder Heilungsversprechen.
                </p>
            </Reveal>

            <ol className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-x-6 gap-y-10">
                {STEPS.map((s, i) => (
                    <Reveal as="li" key={s.title} delay={i * 0.06} className="relative">
                        <div data-testid={`process6-step-${i}`} className="flex xl:flex-col items-start gap-4">
                            <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-[#F0D99E] text-[#F0D99E] font-bold">
                                {i + 1}
                            </span>
                            <div>
                                <h3 className="font-bold text-base leading-snug">{s.title}</h3>
                                <p className="mt-1.5 text-sm text-[#D2D3C4] leading-relaxed">{s.text}</p>
                            </div>
                        </div>
                        {i < STEPS.length - 1 && (
                            <span
                                aria-hidden="true"
                                className="hidden xl:block absolute top-[1.35rem] left-12 right-0 h-px bg-[#F0D99E]/40"
                            />
                        )}
                    </Reveal>
                ))}
            </ol>
        </div>
    </section>
);
