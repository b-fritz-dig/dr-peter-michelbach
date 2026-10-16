import { ScanLine, Cuboid, Hammer, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TEAM_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/0aff2833c10b234a_Team.webp";
const TECH_IMG_URL =
    "https://images.pexels.com/photos/6812432/pexels-photo-6812432.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const FEATURES = [
    {
        icon: Cuboid,
        title: "Dreidimensionale Bildgebung",
        text: "Sofern erforderlich, nutzen wir 3D-Bildgebung für Diagnostik und Planung – etwa um Knochenangebot und Lage wichtiger Strukturen vor einem Eingriff genau zu beurteilen.",
    },
    {
        icon: ScanLine,
        title: "Digitale Abformung",
        text: "Soweit sie im individuellen Fall eingesetzt wird, ersetzt der Intraoralscanner die klassische Abformung mit Abdrucklöffel und Material.",
    },
    {
        icon: Hammer,
        title: "Eigenes Praxislabor, Partner aus der Region",
        text: "Unser eigenes Praxislabor und zahntechnische Partnerlabore aus der Region fertigen Ihren Zahnersatz individuell an – kurze Wege inklusive.",
    },
    {
        icon: Users,
        title: "Enge Abstimmung",
        text: "Zahnarzt, Zahntechnik und Sie als Patientin oder Patient stimmen sich eng ab – von der Planung bis zur fertigen Krone.",
    },
];

export const DigitalTech = () => (
    <section id="praxis" data-testid="digital-tech-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Unsere Praxis
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Digitale Planung und Zahntechnik
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Technik ist für uns kein Selbstzweck. Wir setzen sie dort ein, wo sie Diagnostik, Planung
                    und Zahnersatz konkret unterstützt.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-5 space-y-8">
                    <Reveal>
                        <figure className="rounded-[2rem] overflow-hidden">
                            <img
                                src={TEAM_URL}
                                alt="Das Team der Zahnarztpraxis Dr. Michelbach"
                                className="w-full h-64 sm:h-80 object-cover"
                                loading="lazy"
                            />
                            <figcaption className="mt-3 text-xs text-[#52544D]">
                                Dr. Michelbach und sein Team
                            </figcaption>
                        </figure>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <figure className="rounded-[2rem] overflow-hidden">
                            <img
                                src={TECH_IMG_URL}
                                alt="Symbolbild: zahntechnische Arbeit am Modell"
                                className="w-full h-52 sm:h-64 object-cover"
                                loading="lazy"
                            />
                            <figcaption className="mt-3 text-xs text-[#52544D]">Symbolbild</figcaption>
                        </figure>
                    </Reveal>
                </div>

                <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
                        {FEATURES.map((f, i) => (
                            <Reveal key={f.title} delay={i * 0.07}>
                                <div data-testid={`tech-feature-${i}`}>
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FBF5E6] border border-[#E5CD8E]/60 text-[#575834]">
                                        <f.icon className="w-5 h-5" aria-hidden="true" />
                                    </span>
                                    <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#1C1D1A] leading-snug">
                                        {f.title}
                                    </h3>
                                    <p className="mt-2 text-[#52544D] text-[0.95rem] leading-relaxed">
                                        {f.text}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);
