import { Reveal } from "@/components/Reveal";

const AllOn6Illustration = () => (
    <figure
        data-testid="allon6-illustration"
        className="rounded-[2rem] bg-[#FDFCF7] border border-[#E5CD8E]/60 p-6 sm:p-10"
    >
        <svg
            viewBox="0 0 500 360"
            role="img"
            aria-label="Schematische Darstellung des All-on-6-Konzepts: eine festsitzende Brücke auf sechs Implantaten im Kiefer"
            className="w-full h-auto"
        >
            {/* Kieferknochen */}
            <path d="M60 180 Q 250 110 440 180 L 440 320 L 60 320 Z" fill="#FBF5E6" />
            <path d="M60 180 Q 250 110 440 180" fill="none" stroke="#E5CD8E" strokeWidth="2.5" />
            {/* 6 Implantate */}
            {[112, 158, 204, 296, 342, 388].map((x, i) => {
                const y = 180 - Math.sin(((x - 60) / 380) * Math.PI) * 62;
                return (
                    <g key={i} stroke="#575834" strokeWidth="2.5" fill="none" strokeLinecap="round">
                        <path d={`M${x - 9} ${y} L ${x - 7} ${y + 62} Q ${x - 7} ${y + 74} ${x} ${y + 74} Q ${x + 7} ${y + 74} ${x + 7} ${y + 62} L ${x + 9} ${y}`} />
                        <line x1={x - 8.5} y1={y + 20} x2={x + 8.5} y2={y + 17} />
                        <line x1={x - 8} y1={y + 38} x2={x + 8} y2={y + 35} />
                        <line x1={x - 7.5} y1={y + 55} x2={x + 7.5} y2={y + 52} />
                    </g>
                );
            })}
            {/* Festsitzende Brücke */}
            <path
                d="M92 148 Q 250 74 408 148"
                fill="none"
                stroke="#575834"
                strokeWidth="12"
                strokeLinecap="round"
            />
            {/* Beschriftungen */}
            <g fontFamily="Lato, sans-serif" fontSize="14" fill="#575834" fontWeight="600">
                <line x1="400" y1="120" x2="446" y2="86" stroke="#F0D99E" strokeWidth="2" />
                <text x="330" y="72">Festsitzende Brücke</text>
                <line x1="250" y1="240" x2="250" y2="330" stroke="#F0D99E" strokeWidth="2" strokeDasharray="3 3" opacity="0" />
                <line x1="388" y1="232" x2="452" y2="286" stroke="#F0D99E" strokeWidth="2" />
                <text x="356" y="308">6 Implantate</text>
                <line x1="140" y1="290" x2="96" y2="300" stroke="#F0D99E" strokeWidth="2" />
                <text x="14" y="296">Kiefer-</text>
                <text x="14" y="312">knochen</text>
            </g>
        </svg>
        <figcaption className="mt-4 text-xs text-[#52544D] text-center">
            Schematische Darstellung, vereinfacht
        </figcaption>
    </figure>
);

const BLOCKS = [
    {
        title: "Fest statt herausnehmbar",
        text: "Anders als eine herausnehmbare Prothese bleibt die Versorgung fest im Mund. Sie wird auf den Implantaten befestigt und kann beim Essen und Sprechen mehr Sicherheit geben.",
    },
    {
        title: "Sechs tragende Implantate",
        text: "Sechs künstliche Zahnwurzeln verteilen die Kaukräfte im Kiefer. Wie viele Implantate in Ihrem Fall sinnvoll sind, entscheidet die individuelle Planung – All-on-6 ist ein bewährtes Konzept, kein festes Schema.",
    },
    {
        title: "Individuell geplant, nicht von der Stange",
        text: "Ob All-on-6 für Sie infrage kommt, hängt von Knochenangebot, Gesundheit und Ihren Wünschen ab. Wir prüfen die Voraussetzungen sorgfältig – und besprechen auch Alternativen offen mit Ihnen.",
    },
];

export const Concept6 = () => (
    <section id="konzept" data-testid="concept6-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div>
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Verständlich erklärt
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Was bedeutet All-on-6?
                        </h2>
                        <p className="mt-5 text-[#52544D] leading-relaxed">
                            „All-on-6“ steht für „alles auf sechs“: eine festsitzende Brücke, die einen ganzen
                            zahnlosen Kiefer ersetzt und auf sechs Zahnimplantaten befestigt wird. Die Implantate
                            übernehmen dabei die Aufgabe künstlicher Zahnwurzeln.
                        </p>
                    </Reveal>
                    <div className="mt-8 space-y-8">
                        {BLOCKS.map((b, i) => (
                            <Reveal key={b.title} delay={i * 0.08}>
                                <h3 className="text-lg sm:text-xl font-bold text-[#1C1D1A]">{b.title}</h3>
                                <p className="mt-2 text-[#52544D] leading-relaxed">{b.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
                <Reveal delay={0.15}>
                    <AllOn6Illustration />
                </Reveal>
            </div>
        </div>
    </section>
);
