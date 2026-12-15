import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TOPICS = [
    {
        nr: "01",
        testid: "digital-topic-diagnostik",
        title: "Diagnostik und 3D-Bildgebung",
        text: "Vor Implantationen und anderen Eingriffen kann dreidimensionale Bildgebung helfen, die Situation genau zu beurteilen. Wir setzen sie ein, wenn sie für Diagnostik und Planung erforderlich ist – nicht routinemäßig.",
        links: [
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate", testid: "linkd-implantologie" },
        ],
    },
    {
        nr: "02",
        testid: "digital-topic-abformung",
        title: "Abformung ohne Abdrucklöffel",
        text: "Der Intraoralscanner tastet Ihre Zähne berührungsfrei ab. Soweit er im individuellen Fall eingesetzt wird, entfällt die klassische Abformung – ein Vorteil besonders bei ausgeprägtem Würgereiz.",
        links: [
            { label: "Mehr für Angstpatienten", to: "/angstpatienten", testid: "linkd-angstpatienten" },
        ],
    },
    {
        nr: "03",
        testid: "digital-topic-labor",
        title: "Verzahnt mit dem Labor",
        text: "Digitale Daten fließen direkt in die Anfertigung: Unser Praxislabor und unsere Partnerlabore arbeiten auf ihrer Grundlage – abgestimmt mit Ihnen bei der Anprobe.",
        links: [
            { label: "Mehr zum Praxislabor", to: "/praxislabor", testid: "linkd-praxislabor" },
        ],
    },
];

export const TopicsD = () => {
    const navigate = useNavigate();

    return (
        <section
            id="themen-d"
            data-testid="topicsd-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Für Ihre Behandlung
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Was digitale Zahnmedizin für Sie bedeutet
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei Anwendungen aus unserem Praxisalltag – ehrlich eingeordnet.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {TOPICS.map((t, i) => (
                        <Reveal key={t.nr} delay={i * 0.08}>
                            <article
                                data-testid={t.testid}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                            >
                                <div className="md:col-span-2">
                                    <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                        {t.nr}
                                    </span>
                                </div>
                                <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                    {t.title}
                                </h3>
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{t.text}</p>
                                    {t.links && (
                                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                                            {t.links.map((l) => (
                                                <button
                                                    key={l.testid}
                                                    data-testid={l.testid}
                                                    onClick={() => navigate(l.to)}
                                                    className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                                >
                                                    {l.label}
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1}>
                    <p className="mt-12 rounded-[1.75rem] bg-white border border-[#E5CD8E]/70 p-7 sm:p-9 text-[#52544D] leading-relaxed">
                        <strong className="text-[#1C1D1A] font-semibold">Ehrlich gesagt:</strong> Digitale
                        Verfahren sind Werkzeuge – keine Garantie für ein besseres Ergebnis. Entscheidend
                        bleiben Diagnostik, Erfahrung und die sorgfältige Umsetzung. Genau daran messen wir uns.
                    </p>
                </Reveal>
            </div>
        </section>
    );
};
