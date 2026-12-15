import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TREATMENTS = [
    {
        nr: "01",
        title: "Professionelle Zahnreinigung",
        text: "Gründliche Vorsorge, die über die tägliche Pflege hinausgeht – für gesunde Zähne und gesundes Zahnfleisch.",
        to: "/professionelle-zahnreinigung",
    },
    {
        nr: "02",
        title: "Zahnimplantate / Implantologie",
        text: "Künstliche Zahnwurzeln als tragfähige Grundlage für hochwertigen Zahnersatz – individuell geplant.",
        to: "/zahnimplantate",
    },
    {
        nr: "03",
        title: "All-on-6",
        text: "Eine festsitzende Versorgung für einen ganzen Kiefer auf sechs Implantaten – individuell geprüft.",
        to: "/all-on-6",
    },
    {
        nr: "04",
        title: "Hochwertiger Zahnersatz",
        text: "Kronen, Brücken und Prothesen aus unserem eigenen Praxislabor – passgenau und natürlich.",
        to: "/hochwertiger-zahnersatz",
    },
    {
        nr: "05",
        title: "Zahnerhalt & Zahnfüllungen",
        text: "Eigene Zähne erhalten, so lange es medizinisch sinnvoll ist – schonend und verständlich erklärt.",
        to: "/zahnerhalt-zahnfuellungen",
    },
    {
        nr: "06",
        title: "Aligner",
        text: "Geradere Zähne mit transparenten Schienen – fast unsichtbar und digital geplant.",
        to: "/aligner",
    },
];

export const TreatmentsOverview = () => {
    const navigate = useNavigate();

    return (
        <section
            id="behandlungen"
            data-testid="treatments-overview"
            className="py-20 lg:py-32 bg-white"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Unser Angebot
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Alle Behandlungen im Überblick
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Von der Vorsorge bis zur Implantologie: Sechs Behandlungsfelder, ein Anspruch –
                        verständliche Beratung und sorgfältige Planung.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {TREATMENTS.map((t, i) => (
                        <Reveal key={t.nr} delay={i * 0.05}>
                            <article
                                data-testid={`treatment-row-${t.to.replace("/", "")}`}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 lg:py-10 border-t border-[#575834]/15 last:border-b items-start"
                            >
                                <div className="md:col-span-1">
                                    <span className="text-3xl lg:text-4xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                        {t.nr}
                                    </span>
                                </div>
                                <h3 className="md:col-span-5 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                    {t.title}
                                </h3>
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{t.text}</p>
                                    <button
                                        data-testid={`treatment-link-${t.to.replace("/", "")}`}
                                        onClick={() => navigate(t.to)}
                                        className="mt-3 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                    >
                                        Mehr erfahren
                                        <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
