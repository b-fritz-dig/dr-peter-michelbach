import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TOPICS = [
    {
        nr: "01",
        testid: "topic-fuellungen",
        title: "Kariesbehandlung und Füllungen",
        text: "Ist ein Zahn von Karies betroffen, entfernen wir das erkrankte Gewebe schonend und verschließen den Zahn mit einer Füllung in Zahnfarbe. So bleibt so viel gesunde Zahnsubstanz wie möglich erhalten.",
    },
    {
        nr: "02",
        testid: "topic-erhalt",
        title: "Zahnerhalt vor Zahnersatz",
        text: "Wir behandeln so schonend wie möglich und prüfen zuerst, ob eine Füllung ausreicht. Braucht der Zahn mehr Stabilität, empfehlen wir bei medizinischem Bedarf eine Krone. Lässt sich der Zahn nicht sinnvoll erhalten, besprechen wir mit Ihnen, wie sich die Lücke schließen lässt – etwa mit einer Brücke oder einem Implantat.",
        links: [
            { label: "Mehr zu Zahnersatz", to: "/hochwertiger-zahnersatz", testid: "linke-zahnersatz" },
            { label: "Mehr zu Zahnimplantaten", to: "/zahnimplantate", testid: "linke-implantologie" },
        ],
    },
    {
        nr: "03",
        testid: "topic-vorsorge",
        title: "Vorsorge und Kontrolle",
        text: "Damit es gar nicht erst zur Füllung kommt: Regelmäßige Kontrollen und professionelle Zahnreinigung sind die wirksamste Form des Zahnerhalts.",
        links: [
            {
                label: "Mehr zur professionellen Zahnreinigung",
                to: "/professionelle-zahnreinigung",
                testid: "linke-pzr",
            },
        ],
    },
];

export const TopicsE = () => {
    const navigate = useNavigate();

    return (
        <section
            id="themen-e"
            data-testid="topicse-section"
            className="py-20 lg:py-32 bg-[#FDFCF7]"
            tabIndex={-1}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal className="max-w-2xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Unsere Behandlungen
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Zahnerhalt in drei Feldern
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Von der kleinen Füllung bis zur großen Entscheidung: Wir begleiten Sie mit klarer
                        Beratung und schonender Behandlung.
                    </p>
                </Reveal>

                <div className="mt-12 lg:mt-16">
                    {TOPICS.map((t, i) => (
                        <Reveal key={t.nr} delay={i * 0.08}>
                            <article
                                data-testid={t.testid}
                                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                            >
                                <div className="md:col-span-2">
                                    <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                        {t.nr}
                                    </span>
                                </div>
                                <h3 className="md:col-span-4 text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                    {t.title}
                                </h3>
                                <div className="md:col-span-6">
                                    <p className="text-[#52544D] leading-relaxed">{t.text}</p>
                                    {t.links && (
                                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                                            {t.links.map((l) => (
                                                <button
                                                    key={l.testid}
                                                    data-testid={l.testid}
                                                    onClick={() => navigate(l.to)}
                                                    className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                                >
                                                    {l.label}
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </button>
                                            ))}
                                        </div>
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
