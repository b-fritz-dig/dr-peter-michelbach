import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TOPICS = [
    {
        nr: "01",
        testid: "labor-topic-individuell",
        title: "Individuell angefertigt",
        text: "Kein Zahnersatz von der Stange: Jede Krone, Brücke oder Prothese wird für Ihren Mund angefertigt – mit Farb- und Formabstimmung an Ihren eigenen Zähnen.",
    },
    {
        nr: "02",
        testid: "labor-topic-kurzewege",
        title: "Kurze Wege, schnelle Abstimmung",
        text: "Passt etwas nicht sofort, stimmen wir es direkt vor Ort ab – ohne lange Versandwege und ohne wochenlanges Warten auf Korrekturen.",
    },
    {
        nr: "03",
        testid: "labor-topic-versorgung",
        title: "Teil jeder Versorgung",
        text: "Ob klassischer Zahnersatz oder implantatgetragene Versorgung: Unser Labor ist in die Planung von Anfang an eingebunden.",
        links: [
            { label: "Mehr zu Zahnersatz", to: "/hochwertiger-zahnersatz", testid: "linkl-zahnersatz" },
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate", testid: "linkl-implantologie" },
        ],
    },
];

export const TopicsL = () => {
    const navigate = useNavigate();

    return (
        <section
            id="themen-l"
            data-testid="topicsl-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Für Ihre Versorgung
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Was das für Sie bedeutet
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei konkrete Vorteile, die Sie bei Ihrem Zahnersatz spüren.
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
            </div>
        </section>
    );
};
