import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

const FAQS = [
    {
        q: "Wo wird mein Zahnersatz gefertigt?",
        a: "In unserem eigenen Praxislabor oder bei einem zahntechnischen Partnerlabor aus der Region. Wo Ihre Versorgung entsteht, sagen wir Ihnen transparent bei der Planung.",
    },
    {
        q: "Was bringt mir ein eigenes Praxislabor?",
        a: "Kurze Abstimmungswege: Fragen zu Farbe, Form oder Passform klären wir direkt mit der Zahntechnik – persönlich statt über lange Wege. Das spart Zeit und macht Korrekturen unkompliziert.",
    },
    {
        q: "Kann ich bei Farbe und Form mitbestimmen?",
        a: "Ja, ausdrücklich. Wir stimmen Farbe und Form mit Ihnen ab – an Ihren eigenen Zähnen orientiert und so lange, bis es sich für Sie richtig anfühlt.",
    },
    {
        q: "Was passiert, wenn der Zahnersatz nicht sofort passt?",
        a: "Dann wird nachgebessert. Anprobe und Feinabstimmung gehören zu jeder Versorgung dazu – wir setzen Zahnersatz erst ein, wenn Sitz und Biss stimmen.",
    },
];

export const FaqL = () => (
    <section id="faq" data-testid="faql-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ratgeber
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Häufige Fragen zum Praxislabor
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Kurze, sachliche Antworten rund um Zahntechnik und Anfertigung. Ihre persönliche Frage
                        ist nicht dabei? Sprechen Sie uns an.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-8">
                    <Accordion type="single" collapsible data-testid="faql-accordion" className="w-full">
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={f.q}
                                value={`faql-${i}`}
                                data-testid={`faql-item-${i}`}
                                className="border-b border-[#575834]/15"
                            >
                                <AccordionTrigger
                                    data-testid={`faql-trigger-${i}`}
                                    className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                >
                                    {f.q}
                                </AccordionTrigger>
                                <AccordionContent
                                    data-testid={`faql-content-${i}`}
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
