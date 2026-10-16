import { Reveal } from "@/components/Reveal";

const ImplantIllustration = () => (
    <figure
        data-testid="implant-illustration"
        className="rounded-[2rem] bg-[#FDFCF7] border border-[#E5CD8E]/60 p-6 sm:p-10"
    >
        <svg
            viewBox="0 0 500 400"
            role="img"
            aria-label="Schematische Darstellung eines Zahnimplantats mit Krone, Verbindungsstück und künstlicher Zahnwurzel im Kieferknochen"
            className="w-full h-auto"
        >
            {/* Kieferknochen */}
            <path d="M40 210 Q 210 185 380 210 L 380 360 L 40 360 Z" fill="#FBF5E6" />
            <path d="M40 210 Q 210 185 380 210" fill="none" stroke="#E5CD8E" strokeWidth="2.5" />
            {/* Implantat */}
            <g stroke="#575834" strokeWidth="3" fill="none" strokeLinecap="round">
                <path d="M190 205 L 186 300 Q 186 318 210 318 Q 234 318 234 300 L 230 205" />
                <path d="M187 232 L 233 226" />
                <path d="M186.5 254 L 233.5 248" />
                <path d="M186.5 276 L 233.5 270" />
                <path d="M187.5 296 L 232.5 291" />
            </g>
            {/* Abutment */}
            <path d="M196 205 L 200 176 L 220 176 L 224 205 Z" fill="#575834" opacity="0.85" />
            {/* Krone */}
            <path
                d="M210 96 C 196 80 168 84 166 106 C 164 126 178 138 184 158 C 187 168 195 168 198 156 C 201 146 219 146 222 156 C 225 168 233 168 236 158 C 242 138 256 126 254 106 C 252 84 224 80 210 96 Z"
                fill="#FFFFFF"
                stroke="#575834"
                strokeWidth="3"
                strokeLinejoin="round"
            />
            {/* Beschriftungen */}
            <g fontFamily="Lato, sans-serif" fontSize="14" fill="#575834" fontWeight="600">
                <line x1="258" y1="120" x2="330" y2="104" stroke="#F0D99E" strokeWidth="2" />
                <text x="332" y="100">Krone</text>
                <text x="332" y="116" fontWeight="400" fill="#52544D" fontSize="12">sichtbarer Zahnersatz</text>

                <line x1="226" y1="190" x2="330" y2="178" stroke="#F0D99E" strokeWidth="2" />
                <text x="332" y="174">Abutment</text>
                <text x="332" y="190" fontWeight="400" fill="#52544D" fontSize="12">Verbindungsstück</text>

                <line x1="236" y1="262" x2="330" y2="256" stroke="#F0D99E" strokeWidth="2" />
                <text x="332" y="252">Implantat</text>
                <text x="332" y="268" fontWeight="400" fill="#52544D" fontSize="12">künstliche Zahnwurzel</text>

                <line x1="150" y1="330" x2="90" y2="342" stroke="#F0D99E" strokeWidth="2" />
                <text x="10" y="338">Kiefer-</text>
                <text x="10" y="354">knochen</text>
            </g>
        </svg>
        <figcaption className="mt-4 text-xs text-[#52544D] text-center">
            Schematische Darstellung, vereinfacht
        </figcaption>
    </figure>
);

const BLOCKS = [
    {
        title: "Die künstliche Zahnwurzel",
        text: "Ein Zahnimplantat ist eine kleine, künstliche Zahnwurzel – meist aus gut verträglichem Titan. Sie wird in den Kieferknochen eingesetzt und verwächst dort während der Einheilung mit dem Knochen.",
    },
    {
        title: "Implantat und Zahnersatz wirken zusammen",
        text: "Das Implantat selbst bleibt unsichtbar. Erst der darauf befestigte Zahnersatz – eine Krone, eine Brücke oder eine Prothese – ersetzt den sichtbaren Zahn. Verbindungsstück und Zahnersatz werden individuell für Sie angefertigt.",
    },
    {
        title: "So unterschiedlich sind die Situationen",
        text: "Ob ein einzelner Zahn fehlt, mehrere Zähne betroffen sind oder ein ganzer Kiefer versorgt werden soll: Welche Lösung passt, hängt von Ihrer Ausgangssituation ab – und genau dort setzt unsere Beratung an.",
    },
];

export const Explainer = () => (
    <section id="erklaerung" data-testid="explainer-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div>
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Verständlich erklärt
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Was ist ein Zahnimplantat?
                        </h2>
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
                    <ImplantIllustration />
                </Reveal>
            </div>
        </div>
    </section>
);
