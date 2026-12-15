import { useNavigate } from "react-router-dom";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FAQS = [
    {
        q: "Wie oft ist eine professionelle Zahnreinigung sinnvoll?",
        a: "Das hängt von Ihrer individuellen Situation ab – etwa von Ihrer Mundgesundheit und davon, ob Sie Zahnersatz oder Implantate tragen. Häufig wird ein halbjährlicher Rhythmus empfohlen; was für Sie passt, besprechen wir persönlich.",
    },
    {
        q: "Ist die Behandlung schmerzhaft?",
        a: "In der Regel ist die professionelle Zahnreinigung schonend und gut verträglich. Haben Sie empfindliche Zähne oder Zahnfleisch, sagen Sie uns gern vorher Bescheid – wir passen das Vorgehen an.",
    },
    {
        q: "Was unterscheidet die PZR von der Zahnsteinentfernung?",
        a: "Die Zahnsteinentfernung ist ein Teil davon. Die professionelle Zahnreinigung geht darüber hinaus: Sie umfasst auch das Entfernen weicher Beläge und Verfärbungen, das Glätten und Polieren der Zähne sowie die Pflegeberatung.",
    },
    {
        q: "Was kostet eine professionelle Zahnreinigung?",
        a: "Die Kosten richten sich nach dem individuellen Umfang. Vorab erläutern wir Ihnen verständlich, was Ihr Termin umfasst und mit welchen Kosten zu rechnen ist.",
    },
    {
        q: "Ist die PZR auch mit Zahnersatz oder Implantaten sinnvoll?",
        a: "Ja, gerade dann: Auch Kronen, Brücken, Prothesen und Implantate sammeln Beläge an. Die professionelle Reinigung ist ein sinnvoller Teil der Nachsorge.",
        link: { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate" },
    },
    {
        q: "Ab welchem Alter ist die PZR geeignet?",
        a: "Grundsätzlich kann die professionelle Zahnreinigung für Jugendliche und Erwachsene sinnvoll sein. Ob und in welchem Umfang sie für Sie oder Ihr Kind infrage kommt, besprechen wir im Termin.",
    },
];

export const FaqP = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faqp-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen zur Zahnreinigung
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um die professionelle Zahnreinigung. Ihre persönliche
                            Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faqp-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faqp-${i}`}
                                    data-testid={`faqp-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faqp-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faqp-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faqp-link-${i}`}
                                                onClick={() => navigate(f.link.to)}
                                                className="mt-3 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                            >
                                                {f.link.label}
                                                <ArrowUpRight className="w-4 h-4" />
                                            </button>
                                        )}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};
