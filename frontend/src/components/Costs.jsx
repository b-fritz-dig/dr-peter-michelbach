import { Reveal } from "@/components/Reveal";
import { scrollToId } from "@/lib/scroll";

export const Costs = () => (
    <section id="kosten" data-testid="costs-section" className="py-20 lg:py-28 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <Reveal className="lg:col-span-7">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Transparent von Anfang an
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Kosten und Beratung
                    </h2>
                    <p className="mt-5 text-[#52544D] leading-relaxed">
                        Was eine Implantatversorgung umfasst und kostet, lässt sich pauschal nicht sagen: Beides
                        hängt von Ihrer individuellen Ausgangssituation und der gewählten Versorgung ab – etwa
                        von der Anzahl der Implantate, der Art des Zahnersatzes und möglichen vorbereitenden
                        Behandlungen.
                    </p>
                    <p className="mt-4 text-[#52544D] leading-relaxed">
                        Nach Befund und Planung erhalten Sie deshalb einen persönlichen Behandlungs- und
                        Kostenplan. Darin erläutern wir jede Position verständlich – bevor Sie eine Entscheidung
                        treffen.
                    </p>
                </Reveal>
                <Reveal delay={0.12} className="lg:col-span-5">
                    <div className="rounded-[2rem] bg-[#FBF5E6] border border-[#E5CD8E]/60 p-8 sm:p-10">
                        <h3 className="text-xl font-bold text-[#575834] leading-snug">
                            Ihr Plan vor Ihrer Entscheidung
                        </h3>
                        <ul className="mt-5 space-y-3 text-[#52544D] text-[0.95rem] leading-relaxed list-disc pl-5">
                            <li>Befund und Diagnostik als Grundlage</li>
                            <li>Möglichkeiten und Alternativen im Überblick</li>
                            <li>Behandlungs- und Kostenplan in verständlicher Sprache</li>
                            <li>Zeit für Ihre Fragen – ohne Entscheidungsdruck</li>
                        </ul>
                        <button
                            data-testid="costs-cta-beratung"
                            onClick={() => scrollToId("kontakt")}
                            className="mt-7 inline-flex items-center rounded-full bg-[#575834] text-white font-semibold px-6 py-3.5 hover:bg-[#444528] transition-colors duration-300"
                        >
                            Beratung anfragen
                        </button>
                    </div>
                </Reveal>
            </div>
        </div>
    </section>
);
