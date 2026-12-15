import { Reveal } from "@/components/Reveal";

const STEPS = [
    { title: "Ankommen und kennenlernen", text: "Ihr Kind darf die Praxis in Ruhe entdecken – ohne dass etwas passiert." },
    { title: "Zähne zählen und anschauen", text: "Gemeinsam zählen wir die Zähne und schauen in den Mund – nur so weit, wie Ihr Kind mitmacht." },
    { title: "Altersgerecht erklären", text: "Wir zeigen kindgerecht, was wir sehen – und erklären Ihnen als Eltern alles Weitere verständlich." },
    { title: "Nur so viel wie nötig", text: "Ist eine Behandlung nötig, planen wir sie behutsam und in kleinen Schritten." },
    { title: "Lob und nächster Schritt", text: "Jeder Besuch endet positiv – und mit einem klaren, entspannten Blick aufs nächste Mal." },
];

export const ProcessK = () => (
    <section
        id="erster-besuch"
        data-testid="processk-section"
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
                    So läuft der erste Besuch ab
                </h2>
                <p className="mt-4 text-[#D2D3C4] leading-relaxed">
                    Dieser Ablauf ist ein Beispiel: Wir richten uns ganz nach Ihrem Kind – manche brauchen
                    mehr Zeit, manche weniger.
                </p>
            </Reveal>

            <ol className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-x-6 gap-y-10">
                {STEPS.map((s, i) => (
                    <Reveal as="li" key={s.title} delay={i * 0.06} className="relative">
                        <div data-testid={`processk-step-${i}`} className="flex xl:flex-col items-start gap-4">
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
