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
        q: "Welche Art von Zahnersatz ist die richtige für mich?",
        a: "Das hängt davon ab, wie viele Zähne betroffen sind, wie es um Ihre verbliebenen Zähne steht und was Sie sich wünschen. Nach Befund und Diagnostik besprechen wir die Möglichkeiten verständlich mit Ihnen – einschließlich ihrer Grenzen.",
    },
    {
        q: "Wie lange hält Zahnersatz?",
        a: "Die Haltbarkeit hängt von Material, Versorgungsart, Ihrer häuslichen Pflege und regelmäßigen Kontrollen ab. Ein festes Versprechen gibt es nicht – mit guter Nachsorge schaffen wir aber die besten Voraussetzungen dafür, dass Ihr Zahnersatz lange seinen Dienst tut.",
    },
    {
        q: "Was kostet hochwertiger Zahnersatz?",
        a: "Die Kosten hängen von Art, Umfang und Material Ihrer Versorgung ab. Nach der Planung erhalten Sie einen persönlichen Behandlungs- und Kostenplan, in dem wir jede Position verständlich erläutern – bevor Sie eine Entscheidung treffen.",
    },
    {
        q: "Wird mein Zahnersatz im eigenen Labor gefertigt?",
        a: "Wir arbeiten mit unserem eigenen Praxislabor und zahntechnischen Partnerlaboren aus der Region. So bleiben die Abstimmungswege kurz – von der Planung bis zur Anprobe.",
    },
    {
        q: "Gibt es Zahnersatz ohne klassischen Abdruck?",
        a: "Soweit sie im individuellen Fall eingesetzt wird, kann die digitale Abformung mit dem Intraoralscanner die klassische Abformung mit Abdrucklöffel ersetzen. Ob das in Ihrem Fall möglich ist, besprechen wir bei der Planung.",
    },
    {
        q: "Was ist implantatgetragener Zahnersatz?",
        a: "Dabei wird der Zahnersatz nicht auf eigenen Zähnen, sondern auf Zahnimplantaten befestigt – künstlichen Zahnwurzeln im Kieferknochen. Das kommt zum Beispiel infrage, wenn eigene Zähne als Pfeiler fehlen.",
        link: { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate" },
    },
];

export const FaqZ = () => {
    const navigate = useNavigate();

    return (
        <section id="faq" data-testid="faqz-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ratgeber
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Häufige Fragen zu Zahnersatz
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Kurze, sachliche Antworten rund um Kronen, Brücken und Prothesen. Ihre persönliche
                            Frage ist nicht dabei? Sprechen Sie uns an.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1} className="lg:col-span-8">
                        <Accordion type="single" collapsible data-testid="faqz-accordion" className="w-full">
                            {FAQS.map((f, i) => (
                                <AccordionItem
                                    key={f.q}
                                    value={`faqz-${i}`}
                                    data-testid={`faqz-item-${i}`}
                                    className="border-b border-[#575834]/15"
                                >
                                    <AccordionTrigger
                                        data-testid={`faqz-trigger-${i}`}
                                        className="py-6 text-left text-lg font-semibold text-[#575834] hover:no-underline hover:text-[#444528] [&>svg]:text-[#575834] [&>svg]:w-5 [&>svg]:h-5"
                                    >
                                        {f.q}
                                    </AccordionTrigger>
                                    <AccordionContent
                                        data-testid={`faqz-content-${i}`}
                                        className="text-[#52544D] leading-relaxed text-base pb-6"
                                    >
                                        <p>{f.a}</p>
                                        {f.link && (
                                            <button
                                                data-testid={`faqz-link-${i}`}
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
