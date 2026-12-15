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
        q: "Was bedeutet All-on-6 genau?",
        a: "„All-on-6“ steht für „alles auf sechs“: eine festsitzende Brücke, die einen ganzen zahnlosen Kiefer ersetzt und auf sechs Zahnimplantaten befestigt wird. Die Implantate wirken dabei wie künstliche Zahnwurzeln.",
        link: { label: "Zur Implantologie-Übersicht", to: "/zahnimplantate" },
    },
    {
        q: "Bin ich für All-on-6 geeignet?",
        a: "Das hängt von Ihrem Knochenangebot, Ihrer allgemeinen Gesundheit und Ihren Wünschen ab. In einer persönlichen Beratung prüfen wir Befund und Voraussetzungen – und besprechen auch Alternativen offen mit Ihnen.",
    },
    {
        q: "Sind feste Zähne an einem Tag möglich?",
        a: "Eine sofortige feste provisorische Versorgung hängt von den individuellen Voraussetzungen ab – etwa von der Knochenqualität und Ihrer Ausgangssituation. Ob sie für Sie infrage kommt, prüfen wir in Ruhe bei der Planung.",
    },
    {
        q: "Wie unterscheidet sich All-on-6 von einer herausnehmbaren Prothese?",
        a: "Eine Prothese liegt auf dem Zahnfleisch auf und wird zum Reinigen herausgenommen. Eine All-on-6-Versorgung wird fest auf Implantaten befestigt und bleibt im Mund. Welche Lösung die richtige ist, hängt von Ihrer Situation ab – wir beraten Sie zu beiden Wegen.",
    },
    {
        q: "Was beeinflusst die Kosten?",
        a: "Entscheidend sind der Umfang Ihrer Versorgung, mögliche vorbereitende Behandlungen wie ein Knochenaufbau sowie Material und zahntechnische Anfertigung. Alle Positionen erläutern wir Ihnen vorab verständlich in Ihrem persönlichen Behandlungs- und Kostenplan.",
    },
    {
        q: "Wie pflege ich eine All-on-6-Versorgung?",
        a: "Ähnlich wie eigene Zähne: sorgfältige häusliche Pflege, ergänzt durch regelmäßige Kontrollen und professionelle Reinigung in der Praxis. Was in Ihrem Fall wichtig ist, besprechen wir mit Ihnen – auch nach Abschluss der Behandlung.",
    },
];

export const Faq6 = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faq6-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen zu All-on-6
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um die festsitzende Versorgung eines ganzen Kiefers.
                            Ihre persönliche Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faq6-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faq6-${i}`}
                                    data-testid={`faq6-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faq6-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faq6-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faq6-link-${i}`}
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
