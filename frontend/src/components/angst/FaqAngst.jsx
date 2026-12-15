import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

const FAQS = [
    {
        q: "Ich habe große Angst – wo fange ich an?",
        a: "Am besten mit einem Kennenlerngespräch, bei dem nichts behandelt wird. Sie lernen uns und die Praxis kennen, wir hören zu – und erst dann entscheiden Sie, ob und wie es weitergeht.",
    },
    {
        q: "Was passiert beim ersten Termin?",
        a: "Wir besprechen Ihre Erfahrungen, Ihre Sorgen und Ihre Wünsche. Wenn Sie möchten, schauen wir uns Zähne und Zahnfleisch an – nur so weit, wie es für Sie in Ordnung ist.",
    },
    {
        q: "Kann ich jederzeit eine Pause einlegen?",
        a: "Ja. Vor der Behandlung vereinbaren wir ein klares Abbruchsignal, etwa eine Handbewegung. Sobald Sie es zeigen, halten wir sofort inne – ohne Diskussion.",
    },
    {
        q: "Kann ich eine Vertrauensperson mitbringen?",
        a: "Sehr gern – vom ersten Gespräch bis zur Behandlung. Was Ihnen Sicherheit gibt, planen wir mit ein.",
    },
    {
        q: "Wird vor jedem Schritt erklärt, was passiert?",
        a: "Ja, das ist fester Bestandteil unserer Arbeit. Wir erklären verständlich, was wir tun und warum – und beantworten Ihre Fragen, bevor es losgeht.",
    },
    {
        q: "Was kostet das erste Gespräch?",
        a: "Über Umfang und Kosten Ihres Termins informieren wir Sie transparent im Voraus. Was genau anfällt, besprechen wir, bevor etwas stattfindet.",
    },
];

export const FaqAngst = () => (
    <section id="faq" data-testid="faqangst-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ratgeber
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Häufige Fragen von Angstpatienten
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Kurze, ehrliche Antworten auf die Fragen, die uns erreichen. Ihre persönliche Frage ist
                        nicht dabei? Sprechen Sie uns an.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-8">
                    <Accordion type="single" collapsible data-testid="faqangst-accordion" className="w-full">
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={f.q}
                                value={`faqangst-${i}`}
                                data-testid={`faqangst-item-${i}`}
                                className="border-b border-[#575834]/15"
                            >
                                <AccordionTrigger
                                    data-testid={`faqangst-trigger-${i}`}
                                    className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                >
                                    {f.q}
                                </AccordionTrigger>
                                <AccordionContent
                                    data-testid={`faqangst-content-${i}`}
                                    className="text-[#52544D] leading-relaxed text-base pb-6"
                                >
                                    <p>{f.a}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </Reveal>
            </div>
        </div>
    </section>
);
