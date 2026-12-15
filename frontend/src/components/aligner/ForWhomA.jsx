import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SITUATIONS = [
    {
        nr: "01",
        testid: "aligner-case-correction",
        title: "Zahnfehlstellungen korrigieren",
        text: "Aligner kommen etwa bei Engständen, Lücken oder leicht gedrehten Zähnen infrage. Vor allem leichte bis mittlere Fehlstellungen lassen sich häufig gut mit Schienen behandeln.",
    },
    {
        nr: "02",
        testid: "aligner-case-discreet",
        title: "Unauffällig in Beruf und Alltag",
        text: "Viele Erwachsene wünschen sich eine Zahnkorrektur, die nicht auffällt. Transparente Schienen sind im Gespräch und auf Fotos kaum zu erkennen – und zum Essen herausnehmbar.",
    },
    {
        nr: "03",
        testid: "aligner-case-limits",
        title: "Ehrlich geprüft: Was Aligner nicht leisten",
        text: "Nicht jede Fehlstellung eignet sich für eine Schienentherapie. Bei komplexen Fällen besprechen wir offen, welche Behandlung der bessere Weg ist – auch wenn das bedeutet, von Alignern abzuraten.",
        links: [
            {
                label: "Mehr zur digitalen Planung in unserer Praxis",
                to: "/zahnimplantate#praxis",
                testid: "linka-digitale-planung",
            },
        ],
    },
];

export const ForWhomA = () => {
    const navigate = useNavigate();

    return (
        <section
            id="eignung-a"
            data-testid="forwhoma-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ihre Ausgangssituation
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Für wen kommen Aligner infrage?
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Ob eine Schienentherapie zu Ihrer Fehlstellung passt, prüfen wir nach Befund und
                        Diagnostik – ehrlich und ohne vorschnelle Versprechen.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {SITUATIONS.map((s, i) => (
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
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{s.text}</p>
                                    {s.links && (
                                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                                            {s.links.map((l) => (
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
