import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TYPES = [
    {
        nr: "01",
        testid: "type-krone",
        title: "Kronen",
        text: "Ist ein Zahn stark beschädigt, aber die Wurzel erhaltenswert, schützt eine Krone den verbliebenen Zahn. Sie wird wie eine Hülle über den präparierten Zahn gesetzt und in Farbe und Form angepasst.",
    },
    {
        nr: "02",
        testid: "type-bruecke",
        title: "Brücken",
        text: "Fehlt ein Zahn, kann eine Brücke die Lücke schließen: Sie wird an den Nachbarzähnen – oder an Implantaten – befestigt und sitzt fest im Mund.",
    },
    {
        nr: "03",
        testid: "type-prothese",
        title: "Prothesen und implantatgetragener Zahnersatz",
        text: "Fehlen mehrere oder alle Zähne, kommen herausnehmbare Prothesen oder festsitzender Zahnersatz auf Implantaten infrage. Welche Lösung passt, besprechen wir anhand Ihrer Ausgangssituation.",
        links: [
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate", testid: "linkz-implantologie" },
            { label: "Mehr über All-on-6", to: "/all-on-6", testid: "linkz-all-on-6" },
        ],
    },
];

export const TypesZ = () => {
    const navigate = useNavigate();

    return (
        <section
            id="arten"
            data-testid="typesz-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Die Möglichkeiten
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Welche Arten von Zahnersatz gibt es?
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei Grundformen – und viele individuelle Varianten. Welche Versorgung für Sie die
                        richtige ist, klären wir im persönlichen Gespräch.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {TYPES.map((t, i) => (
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
