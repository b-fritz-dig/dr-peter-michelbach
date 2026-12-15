import { Reveal } from "@/components/Reveal";

const TEAM_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/0aff2833c10b234a_Team.webp";

const POINTS = [
    "Eigenes Praxislabor und zahntechnische Partnerlabore aus der Region",
    "Kurze Abstimmungswege zwischen Zahnarzt und Zahntechnik",
    "Farb- und Formabstimmung gemeinsam mit Ihnen",
    "Soweit im individuellen Fall eingesetzt: digitale Abformung mit dem Intraoralscanner",
];

export const LabZ = () => (
    <section id="labor" data-testid="labz-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <Reveal>
                    <figure className="rounded-[2rem] overflow-hidden">
                        <img
                            src={TEAM_URL}
                            alt="Das Team der Zahnarztpraxis Dr. Michelbach"
                            className="w-full h-72 sm:h-96 object-cover"
                            loading="lazy"
                        />
                        <figcaption className="mt-3 text-xs text-[#52544D]">
                            Dr. Michelbach und sein Team
                        </figcaption>
                    </figure>
                </Reveal>
                <div>
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Zahntechnik
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Aus unserem Praxislabor – mit Partnern aus der Region
                        </h2>
                        <p className="mt-5 text-[#52544D] leading-relaxed">
                            Zahnersatz entsteht in enger Zusammenarbeit zwischen Zahnarzt und Zahntechnik. Bei
                            uns stimmen sich alle Beteiligten direkt ab – von der Planung über die Anfertigung
                            bis zur Anprobe. Sie als Patientin oder Patient sind dabei eingebunden: Was gut
                            aussieht und sich richtig anfühlt, entscheiden wir gemeinsam.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <ul className="mt-7 space-y-3.5">
                            {POINTS.map((p) => (
                                <li key={p} className="flex items-start gap-3 text-[#52544D] leading-relaxed">
                                    <span
                                        aria-hidden="true"
                                        className="mt-2.5 inline-block w-2 h-2 rotate-45 bg-[#F0D99E] shrink-0"
                                    />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </div>
    </section>
);
