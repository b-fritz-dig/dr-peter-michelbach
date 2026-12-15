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
        q: "Wie funktionieren Aligner?",
        a: "Sie tragen eine Reihe durchsichtiger Schienen in einer festgelegten Reihenfolge. Jede Schiene bewegt Ihre Zähne ein kleines Stück in Richtung der geplanten Position. Wichtig ist das konsequente Tragen – wir besprechen mit Ihnen, was das im Alltag bedeutet.",
    },
    {
        q: "Wie lange dauert eine Aligner-Behandlung?",
        a: "Das hängt von Ihrer individuellen Fehlstellung ab und davon, wie konsequent die Schienen getragen werden. Einen belastbaren Rahmen nennen wir Ihnen nach Befund und digitaler Planung – feste Zeitversprechen vorab wären unseriös.",
    },
    {
        q: "Für welche Fehlstellungen eignen sich Aligner?",
        a: "Vor allem für leichte bis mittlere Fehlstellungen wie Engstände, Lücken oder leicht gedrehte Zähne. Bei komplexen Fällen besprechen wir offen, welche Behandlung der bessere Weg ist.",
    },
    {
        q: "Sind Aligner wirklich unsichtbar?",
        a: "Aligner sind transparent und fallen deutlich weniger auf als eine feste Zahnspange. Ganz unsichtbar sind sie bei genauem Hinsehen nicht – das sagen wir Ihnen ehrlich.",
    },
    {
        q: "Was kostet eine Aligner-Behandlung?",
        a: "Die Kosten hängen vom Umfang der Korrektur ab – etwa davon, wie viele Schienen nötig sind. Nach der Planung erhalten Sie einen persönlichen Behandlungs- und Kostenplan, den wir verständlich mit Ihnen besprechen.",
    },
    {
        q: "Was passiert nach der Behandlung?",
        a: "Zähne können sich zurückbewegen. Deshalb ist eine Haltephase wichtig – etwa mit einer Retentionsschiene für die Nacht. Was in Ihrem Fall sinnvoll ist, besprechen wir zum Abschluss der Behandlung.",
        link: { label: "Mehr zu Zahnerhalt und Vorsorge", to: "/zahnerhalt-zahnfuellungen" },
    },
];

export const FaqA = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faqa-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen zu Alignern
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um die Behandlung mit transparenten Schienen. Ihre
                            persönliche Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faqa-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faqa-${i}`}
                                    data-testid={`faqa-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faqa-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faqa-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faqa-link-${i}`}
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
