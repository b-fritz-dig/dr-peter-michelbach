import { Reveal } from "@/components/Reveal";

const STEPS = [
    { title: "Beratung und Planung", text: "Gespräch, Befund und Ihr individueller Plan." },
    { title: "Gegebenenfalls vorbereitende Behandlung", text: "Zum Beispiel Zahnerhalt oder Knochenaufbau." },
    { title: "Implantation", text: "Das Implantat wird in den Kieferknochen eingesetzt." },
    { title: "Einheilung", text: "Das Implantat verwächst in Ruhe mit dem Knochen." },
    { title: "Versorgung mit Zahnersatz", text: "Krone, Brücke oder Prothese wird angefertigt und eingesetzt." },
    { title: "Nachsorge", text: "Regelmäßige Kontrollen begleiten Ihre Versorgung." },
];

export const Timeline = () => (
    <section
        id="ablauf"
        data-testid="timeline-section"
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
                    Der Behandlungsablauf im Überblick
                </h2>
                <p className="mt-4 text-[#D2D3C4] leading-relaxed">
                    Jede Behandlung ist anders. Dieser Ablauf zeigt beispielhaft, wie eine Implantatversorgung
                    aussehen kann – wir passen ihn individuell an Ihre Situation an.
                </p>
            </Reveal>

            <ol className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-x-6 gap-y-10">
                {STEPS.map((s, i) => (
                    <Reveal as="li" key={s.title} delay={i * 0.06} className="relative">
                        <div data-testid={`timeline-step-${i}`} className="flex xl:flex-col items-start gap-4">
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
