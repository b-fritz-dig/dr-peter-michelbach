import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SITUATIONS = [
    {
        nr: "01",
        testid: "candidate-toothless",
        title: "Der Kiefer ist zahnlos",
        text: "Sie tragen bereits eine herausnehmbare Prothese und wünschen sich eine Versorgung, die fest sitzt – ohne Haftcreme und ohne Verrutschen.",
    },
    {
        nr: "02",
        testid: "candidate-not-preservable",
        title: "Die verbliebenen Zähne sind nicht mehr erhaltungsfähig",
        text: "Wenn Zahnerhalt medizinisch nicht mehr sinnvoll ist, kann eine komplette Versorgung auf Implantaten die bessere Perspektive sein. Diese Entscheidung treffen wir erst nach sorgfältiger Prüfung – gemeinsam mit Ihnen.",
    },
    {
        nr: "03",
        testid: "candidate-fixed-teeth",
        title: "Sie wünschen sich fest sitzende Zähne",
        text: "Sicherheit beim Essen, Sprechen und Lachen: Eine festsitzende Versorgung kommt dem Gefühl eigener Zähne näher als eine herausnehmbare Lösung.",
    },
];

export const Candidates6 = () => {
    const navigate = useNavigate();

    return (
        <section
            id="eignung"
            data-testid="candidates6-section"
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
                        Für wen kommt All-on-6 infrage?
                    </h2>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Drei Situationen, in denen wir häufig über All-on-6 sprechen. Ob das Konzept zu Ihnen
                        passt, entscheiden Knochenangebot, allgemeine Gesundheit und Ihre persönlichen Wünsche.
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
                                <p className="md:col-span-6 text-[#52544D] leading-relaxed">{s.text}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1}>
                    <div className="mt-12 rounded-[1.75rem] bg-white border border-[#E5CD8E]/70 p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
                        <p className="text-[#52544D] leading-relaxed max-w-2xl">
                            <strong className="text-[#1C1D1A] font-semibold">
                                Gut zu wissen:
                            </strong>{" "}
                            Auch bei zurückgebildetem Kieferknochen kann eine Versorgung möglich sein – etwa mit
                            einem vorbereitenden Knochenaufbau, den wir in unserer Praxis auch mit Eigenblut
                            durchführen.
                        </p>
                        <button
                            data-testid="link-implantologie-knochenaufbau"
                            onClick={() => navigate("/zahnimplantate#knochenaufbau")}
                            className="shrink-0 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                        >
                            Mehr zum Knochenaufbau
                            <ArrowUpRight className="w-4 h-4" />
                        </button>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
