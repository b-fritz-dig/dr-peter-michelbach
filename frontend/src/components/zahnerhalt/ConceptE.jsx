import { ShieldPlus, SearchCheck, Brush } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const BLOCKS = [
    {
        icon: ShieldPlus,
        title: "Eigene Zähne zuerst",
        text: "Zahnerhalt bedeutet: Wir behandeln Ihre Zähne so, dass sie möglichst lange gesund bleiben. Erst wenn ein Zahn medizinisch nicht mehr erhaltenswert ist, besprechen wir Alternativen.",
    },
    {
        icon: SearchCheck,
        title: "Früh erkennen, klein behandeln",
        text: "Regelmäßige Kontrollen helfen, Karies früh zu erkennen – oft reicht dann eine kleine, schonende Behandlung statt eines größeren Eingriffs.",
    },
    {
        icon: Brush,
        title: "Füllungen, die nicht auffallen",
        text: "Moderne Füllungen werden in Zahnfarbe angefertigt und sorgfältig angepasst. Das Ziel: Sie sollen Ihre Zähne zeigen – nicht Ihre Füllungen.",
    },
];

export const ConceptE = () => (
    <section id="erklaerung-e" data-testid="concepte-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Verständlich erklärt
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Was bedeutet Zahnerhalt?
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Zahnerhalt umfasst alles, was Ihre eigenen Zähne gesund hält: von der Vorsorge über die
                    Kariesbehandlung bis zur Füllung. Drei Grundsätze leiten uns dabei.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
                {BLOCKS.map((b, i) => (
                    <Reveal key={b.title} delay={i * 0.08}>
                        <div data-testid={`concepte-block-${i}`} className="border-t-2 border-[#F0D99E] pt-7">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FBF5E6] border border-[#E5CD8E]/60 text-[#575834]">
                                <b.icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#1C1D1A] leading-snug">
                                {b.title}
                            </h3>
                            <p className="mt-2 text-[#52544D] text-[0.95rem] leading-relaxed">{b.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
