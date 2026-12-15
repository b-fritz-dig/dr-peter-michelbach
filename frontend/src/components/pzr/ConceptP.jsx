import { Sparkles, ShieldCheck, HandHeart } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const BLOCKS = [
    {
        icon: Sparkles,
        title: "Mehr als Zähneputzen",
        text: "Die professionelle Zahnreinigung – kurz PZR – entfernt Zahnbeläge und Verfärbungen auch an Stellen, die Sie zu Hause nicht erreichen: in Zahnzwischenräumen, am Zahnfleischrand und in kleinen Vertiefungen.",
    },
    {
        icon: ShieldCheck,
        title: "Vorsorge für Zähne und Zahnfleisch",
        text: "Beläge enthalten Bakterien, die Karies und Zahnfleischentzündungen begünstigen können. Die regelmäßige Entfernung ist ein Baustein der Vorsorge – ergänzend zu Ihrer häuslichen Pflege.",
    },
    {
        icon: HandHeart,
        title: "Schonend und individuell",
        text: "Wir richten Umfang und Vorgehen nach Ihrer Situation aus – etwa bei empfindlichen Zähnen, Zahnersatz oder Implantaten. Und wir zeigen Ihnen, worauf Sie bei der Pflege zu Hause achten können.",
    },
];

export const ConceptP = () => (
    <section id="erklaerung-p" data-testid="conceptp-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Verständlich erklärt
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Was ist eine professionelle Zahnreinigung?
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Die PZR ist eine gründliche Reinigung aller Zähne durch speziell geschultes Personal –
                    deutlich umfangreicher als die tägliche Pflege zu Hause.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
                {BLOCKS.map((b, i) => (
                    <Reveal key={b.title} delay={i * 0.08}>
                        <div data-testid={`conceptp-block-${i}`} className="border-t-2 border-[#F0D99E] pt-7">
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
