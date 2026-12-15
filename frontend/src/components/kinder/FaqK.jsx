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
        q: "Wann sollte mein Kind zum ersten Mal zum Zahnarzt?",
        a: "Möglichst früh und ohne akuten Anlass – so lernt Ihr Kind die Praxis entspannt kennen, bevor jemals etwas wehtut. Ein guter Zeitpunkt ist, sobald die ersten Zähne da sind.",
    },
    {
        q: "Wie bereite ich mein Kind auf den Besuch vor?",
        a: "Am besten ganz unaufgeregt: Erzählen Sie sachlich, dass wir die Zähne zählen und anschauen. Vermeiden Sie Worte wie „Schmerz“ oder „Spritze“ – und versprechen Sie nichts, was wir nicht halten können. Den Rest übernehmen wir.",
    },
    {
        q: "Was, wenn mein Kind Angst hat?",
        a: "Dann nehmen wir uns Zeit. Ihr Kind bestimmt das Tempo, und es wird nichts gegen seinen Willen gemacht. Viele unserer Ansätze für Angstpatienten gelten auch für Kinder.",
        link: { label: "Mehr für Angstpatienten", to: "/angstpatienten" },
    },
    {
        q: "Was kosten die Vorsorgetermine für Kinder?",
        a: "Viele Vorsorgeleistungen für Kinder und Jugendliche sind Teil der gesetzlichen Versorgung. Was darüber hinaus sinnvoll ist – etwa eine professionelle Zahnreinigung – besprechen wir transparent mit Ihnen, bevor etwas stattfindet.",
    },
    {
        q: "Ab wann können Kinder alleine Zähne putzen?",
        a: "Feinmotorisch schaffen das Kinder erst spät zuverlässig. Deshalb gilt: Eltern putzen nach – bei den Milchzähnen konsequent, später so lange, bis das Ergebnis stimmt. Gern zeigen wir Ihnen, worauf es ankommt.",
    },
    {
        q: "Behandeln Sie auch die Eltern und Großeltern?",
        a: "Ja, wir sind eine Praxis für die ganze Familie – von der ersten Vorsorge bis zu Zahnersatz und Implantaten. Termine für Eltern und Kinder stimmen wir gern aufeinander ab.",
        link: { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate" },
    },
];

export const FaqK = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faqk-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen von Eltern
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um Kinderzahnheilkunde und Familientermine. Ihre
                            persönliche Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faqk-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faqk-${i}`}
                                    data-testid={`faqk-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faqk-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faqk-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faqk-link-${i}`}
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
