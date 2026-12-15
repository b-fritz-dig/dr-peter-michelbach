import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

const FAQS = [
    {
        q: "Ist eine 3D-Aufnahme bei jeder Behandlung nötig?",
        a: "Nein. Wir nutzen dreidimensionale Bildgebung nur, sofern sie für Diagnostik und Planung erforderlich ist – etwa vor einer Implantation. In vielen Fällen reichen klassische Aufnahmen oder der klinische Befund.",
    },
    {
        q: "Ist die 3D-Bildgebung strahlungsfrei?",
        a: "Nein – ehrlicherweise nicht. Die 3D-Bildgebung arbeitet mit Röntgenstrahlen. Deshalb setzen wir sie gezielt und nur dann ein, wenn der diagnostische Nutzen es rechtfertigt.",
    },
    {
        q: "Bekomme ich immer einen digitalen Abdruck?",
        a: "Der Intraoralscanner kommt zum Einsatz, soweit er im individuellen Fall passt. Es gibt Situationen, in denen die klassische Abformung die bessere Wahl ist – das besprechen wir vorab mit Ihnen.",
    },
    {
        q: "Was passiert mit meinen digitalen Daten?",
        a: "Ihre Behandlungsdaten verarbeiten wir verantwortungsvoll und nur für Ihre Diagnostik, Planung und Versorgung. Diese Website selbst setzt bewusst keine Tracking-Werkzeuge ein.",
    },
];

export const FaqD = () => (
    <section id="faq" data-testid="faqd-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ratgeber
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Häufige Fragen zur digitalen Zahnmedizin
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Kurze, ehrliche Antworten – ohne Technik-Versprechen. Ihre persönliche Frage ist nicht
                        dabei? Sprechen Sie uns an.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-8">
                    <Accordion type="single" collapsible data-testid="faqd-accordion" className="w-full">
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={f.q}
                                value={`faqd-${i}`}
                                data-testid={`faqd-item-${i}`}
                                className="border-b border-[#575834]/15"
                            >
                                <AccordionTrigger
                                    data-testid={`faqd-trigger-${i}`}
                                    className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                >
                                    {f.q}
                                </AccordionTrigger>
                                <AccordionContent
                                    data-testid={`faqd-content-${i}`}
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
