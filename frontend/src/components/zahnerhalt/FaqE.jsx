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
        q: "Tut eine Füllungsbehandlung weh?",
        a: "Auf Wunsch betäuben wir den Bereich vor der Behandlung, sodass Sie in der Regel nichts spüren. Sagen Sie uns gern vorab, wenn Sie sich Sorgen machen – wir nehmen uns Zeit für Sie.",
    },
    {
        q: "Welche Füllungsmaterialien verwenden Sie?",
        a: "Wir setzen überwiegend zahnfarbene Füllungen ein, die sich optisch an Ihre Zähne anpassen. Welches Material in Ihrem Fall geeignet ist, besprechen wir vor der Behandlung.",
    },
    {
        q: "Wann reicht eine Füllung, wann braucht es eine Krone?",
        a: "Das hängt davon ab, wie viel gesunde Zahnsubstanz erhalten ist. Reicht sie für eine Füllung nicht mehr aus, kann eine Krone der bessere Weg sein. Wir erklären Ihnen beide Möglichkeiten verständlich.",
        link: { label: "Mehr zu Zahnersatz", to: "/hochwertiger-zahnersatz" },
    },
    {
        q: "Wie oft sollte ich zur Kontrolle kommen?",
        a: "Häufig wird ein halbjährlicher Kontrolltermin empfohlen. Welcher Rhythmus für Sie sinnvoll ist, hängt von Ihrer individuellen Situation ab – das besprechen wir persönlich.",
    },
    {
        q: "Was kostet eine Füllung?",
        a: "Die Kosten hängen von Umfang und Material der Füllung ab. Vorab erläutern wir Ihnen verständlich, welche Behandlung wir empfehlen und mit welchen Kosten zu rechnen ist.",
    },
    {
        q: "Ich habe Zahnschmerzen – was soll ich tun?",
        a: "Zahnschmerzen sollten zeitnah untersucht werden, damit eine kleine Ursache nicht zu einem größeren Problem wird. Je früher wir schauen, desto schonender lässt sich meist behandeln.",
    },
];

export const FaqE = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faqe-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen zu Zahnerhalt und Füllungen
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um Karies, Füllungen und Vorsorge. Ihre persönliche
                            Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faqe-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faqe-${i}`}
                                    data-testid={`faqe-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faqe-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faqe-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faqe-link-${i}`}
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
