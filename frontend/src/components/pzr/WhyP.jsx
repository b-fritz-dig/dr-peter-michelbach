import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const REASONS = [
    {
        nr: "01",
        testid: "reason-vorsorge",
        title: "Karies und Zahnfleischentzündungen vorbeugen",
        text: "Beläge an schwer erreichbaren Stellen sind ein Nährboden für Bakterien. Ihre regelmäßige Entfernung unterstützt die Gesundheit von Zähnen und Zahnfleisch.",
    },
    {
        nr: "02",
        testid: "reason-zahnersatz",
        title: "Zahnersatz und Implantate länger begleiten",
        text: "Auch Kronen, Brücken, Prothesen und Implantate profitieren von regelmäßiger professioneller Reinigung – sie gehört zur sinnvollen Nachsorge.",
        links: [
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate", testid: "linkp-implantologie" },
            { label: "Mehr zu Zahnersatz", to: "/hochwertiger-zahnersatz", testid: "linkp-zahnersatz" },
        ],
    },
    {
        nr: "03",
        testid: "reason-gefuehl",
        title: "Ein spürbar sauberes Gefühl",
        text: "Nach der Reinigung fühlen sich die Zähne glatt an – und Verfärbungen etwa durch Kaffee oder Tee sind deutlich reduziert.",
    },
];

export const WhyP = () => {
    const navigate = useNavigate();

    return (
        <section
            id="vorteile-p"
            data-testid="whyp-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Gute Gründe
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Warum regelmäßig zur professionellen Zahnreinigung?
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei Gründe, die für eine regelmäßige PZR sprechen – wie oft sie für Sie sinnvoll ist,
                        besprechen wir individuell.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {REASONS.map((r, i) => (
                        <Reveal key={r.nr} delay={i * 0.08}>
                            <article
                                data-testid={r.testid}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                            >
                                <div className="md:col-span-2">
                                    <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                        {r.nr}
                                    </span>
                                </div>
                                <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                    {r.title}
                                </h3>
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{r.text}</p>
                                    {r.links && (
                                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                                            {r.links.map((l) => (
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
