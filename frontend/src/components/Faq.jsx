import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { previewToast } from "@/components/Situations";
import { scrollToId } from "@/lib/scroll";

const FAQS = [
    {
        q: "Kommen Zahnimplantate für mich infrage?",
        a: "Das hängt von Ihrer allgemeinen Gesundheit, dem Zustand Ihrer Zähne und Ihres Kieferknochens ab. In einem persönlichen Beratungstermin erheben wir Ihren Befund und prüfen gemeinsam, welche Versorgung für Sie sinnvoll ist – ein Implantat ist eine von mehreren Möglichkeiten.",
    },
    {
        q: "Wann kann ein Knochenaufbau notwendig sein?",
        a: "Nach dem Verlust eines Zahns bildet sich der Kieferknochen mit der Zeit zurück. Reicht das Knochenangebot für ein Implantat nicht aus, kann ein Knochenaufbau sinnvoll sein. Ob das in Ihrem Fall nötig ist, klärt die individuelle Diagnostik – bei Bedarf auch mit dreidimensionaler Bildgebung.",
    },
    {
        q: "Wie läuft eine Implantatbehandlung ab?",
        a: "Beispielhaft: Beratung und Planung, gegebenenfalls eine vorbereitende Behandlung, die Implantation, die Einheilung, die Versorgung mit Zahnersatz und die Nachsorge. Den genauen Ablauf passen wir an Ihre Situation an.",
        link: { label: "Zum beispielhaften Ablauf", target: "ablauf" },
    },
    {
        q: "Was beeinflusst die Kosten?",
        a: "Entscheidend sind Umfang und Art Ihrer Versorgung: die Anzahl der Implantate, der gewählte Zahnersatz und ob vorbereitende Maßnahmen wie ein Knochenaufbau nötig sind. Alle Positionen erläutern wir Ihnen vorab verständlich in Ihrem persönlichen Behandlungs- und Kostenplan.",
    },
    {
        q: "Welche Alternativen gibt es?",
        a: "Je nach Situation kommen auch eine konventionelle Brücke oder herausnehmbarer Zahnersatz infrage. Unser Ziel ist es, Ihre natürlichen Zähne möglichst zu erhalten. Wir besprechen alle Möglichkeiten offen mit Ihnen – einschließlich ihrer Grenzen.",
    },
    {
        q: "Sind feste Zähne an einem Tag möglich?",
        a: "Eine sofortige feste provisorische Versorgung hängt von den individuellen Voraussetzungen ab – etwa von der Knochenqualität und Ihrer Ausgangssituation. Ob sie für Sie infrage kommt, prüfen wir in Ruhe bei der Planung.",
        link: { label: "Mehr zur geplanten Seite All-on-6", preview: true },
    },
];

export const Faq = () => (
    <section id="faq" data-testid="faq-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ratgeber
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Häufige Fragen
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Kurze, sachliche Antworten auf die Fragen, die uns am häufigsten erreichen. Ihre
                        persönliche Frage ist nicht dabei? Sprechen Sie uns an.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-8">
                    <Accordion type="single" collapsible data-testid="faq-accordion" className="w-full">
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={f.q}
                                value={`faq-${i}`}
                                data-testid={`faq-item-${i}`}
                                className="border-b border-[#575834]/15"
                            >
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                >
                                    {f.q}
                                </AccordionTrigger>
                                <AccordionContent
                                    data-testid={`faq-content-${i}`}
                                    className="text-[#52544D] leading-relaxed text-base pb-6"
                                >
                                    <p>{f.a}</p>
                                    {f.link && (
                                        <button
                                            data-testid={`faq-link-${i}`}
                                            onClick={() =>
                                                f.link.preview ? previewToast() : scrollToId(f.link.target)
                                            }
                                            className="mt-3 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                        >
                                            {f.link.label}
                                            <ArrowUpRight className="w-4 h-4" />
                                            {f.link.preview && (
                                                <span className="ml-1 text-[0.65rem] uppercase tracking-widest font-bold text-[#575834]/70 border border-[#E5CD8E] rounded-full px-2 py-0.5">
                                                    Vorschau
                                                </span>
                                            )}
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
