import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TOPICS = [
    {
        nr: "01",
        testid: "kinder-topic-erster-besuch",
        title: "Der erste Besuch",
        text: "Beim ersten Termin steht das Kennenlernen im Mittelpunkt: Wir zählen gemeinsam die Zähne, schauen in den Mund, soweit Ihr Kind mitmacht – und feiern am Ende, was geschafft wurde.",
    },
    {
        nr: "02",
        testid: "kinder-topic-vorsorge",
        title: "Vorsorge für Kinder und Jugendliche",
        text: "Regelmäßige Kontrollen, altersgerechte Erklärungen zur Zahnpflege und – je nach Situation – ergänzende Vorsorgemaßnahmen wie eine Fissurenversiegelung der Backenzähne.",
        links: [
            {
                label: "Mehr zur professionellen Zahnreinigung",
                to: "/professionelle-zahnreinigung",
                testid: "linkk-pzr",
            },
        ],
    },
    {
        nr: "03",
        testid: "kinder-topic-familie",
        title: "Für die ganze Familie",
        text: "Vom ersten Milchzahn bis zur Versorgung der Großeltern: Wir stimmen Termine für Eltern und Kinder aufeinander ab – und behandeln auch Erwachsene, die sich vor dem Zahnarzt fürchten.",
        links: [
            {
                label: "Mehr für Angstpatienten",
                to: "/angstpatienten",
                testid: "linkk-angstpatienten",
            },
        ],
    },
];

export const TopicsK = () => {
    const navigate = useNavigate();

    return (
        <section
            id="themen-k"
            data-testid="topicsk-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Unsere Begleitung
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Kinder und Familien in drei Feldern
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Vom ersten Kennenlernen bis zur gemeinsamen Vorsorge der ganzen Familie – so sieht die
                        Begleitung bei uns aus.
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
