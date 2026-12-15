import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const previewToast = () =>
    toast.info("Vorschauziel", {
        description:
            "Diese Seite ist im Prototyp gekennzeichnet und befindet sich derzeit in Planung.",
    });

const SITUATIONS = [
    {
        nr: "01",
        testid: "treatment-situation-single",
        title: "Ein einzelner Zahn fehlt",
        text: "Eine einzelne Lücke lässt sich häufig mit einer Implantatkrone schließen – ohne dass die gesunden Nachbarzähne beschliffen werden müssen. Das Implantat übernimmt die Rolle der Zahnwurzel, die Krone die des sichtbaren Zahns.",
    },
    {
        nr: "02",
        testid: "treatment-situation-multiple",
        title: "Mehrere Zähne fehlen",
        text: "Fehlen mehrere Zähne nebeneinander, können Implantate als tragende Pfeiler für eine Brücke dienen. So entsteht eine fest sitzende Versorgung, die beim Sprechen und Essen Sicherheit gibt.",
    },
    {
        nr: "03",
        testid: "treatment-situation-full-arch",
        title: "Ein ganzer Kiefer soll versorgt werden",
        text: "Ist ein Kiefer zahnlos oder sind die verbliebenen Zähne nicht mehr erhaltungsfähig, kann eine feste Versorgung auf mehreren Implantaten infrage kommen – etwa das Konzept All-on-6. Ob es für Ihre Situation geeignet ist, prüfen wir individuell in Ruhe.",
        link: { label: "Mehr über All-on-6", to: "/all-on-6" },
    },
];

export const Situations = () => {
    const navigate = useNavigate();

    return (
        <section
            id="versorgung"
            data-testid="situations-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Ihre Ausgangssituation
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Welche Versorgung kommt infrage?
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei typische Situationen – und was sie für die Planung bedeuten. Welche Versorgung für Sie
                        die richtige ist, klären wir im persönlichen Gespräch.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {SITUATIONS.map((s, i) => (
                        <Reveal key={s.nr} delay={i * 0.08}>
                            <article
                                data-testid={s.testid}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                            >
                                <div className="md:col-span-2">
                                    <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                        {s.nr}
                                    </span>
                                </div>
                                <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                    {s.title}
                                </h3>
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{s.text}</p>
                                    {s.link && (
                                        <button
                                            data-testid="link-all-on-6"
                                            onClick={() => navigate(s.link.to)}
                                            className="mt-4 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                        >
                                            {s.link.label}
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
