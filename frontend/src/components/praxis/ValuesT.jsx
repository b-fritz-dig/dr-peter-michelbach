import { MessagesSquare, ShieldPlus, Gem } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const VALUES = [
    {
        icon: MessagesSquare,
        title: "Verständliche Beratung",
        text: "Wir erklären Befunde und Behandlungen in klaren Worten – damit Sie jede Entscheidung mit ruhigem Gefühl treffen können.",
    },
    {
        icon: ShieldPlus,
        title: "Zahnerhalt zuerst",
        text: "Ihre natürlichen Zähne erhalten wir, wann immer es medizinisch sinnvoll ist. Größere Eingriffe empfehlen wir erst, wenn sie wirklich der richtige Weg sind.",
    },
    {
        icon: Gem,
        title: "Qualität mit Ruhe",
        text: "Gute Zahnmedizin braucht Zeit. Wir planen Termine großzügig und arbeiten sorgfältig – vom ersten Gespräch bis zur Nachsorge.",
    },
];

export const ValuesT = () => (
    <section id="werte" data-testid="valuest-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Unsere Werte
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Wofür wir stehen
                </h2>
                <p className="mt-4 text-[#52544D] leading-relaxed">
                    Drei Grundsätze, an denen wir uns jeden Tag messen lassen möchten.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
                {VALUES.map((v, i) => (
                    <Reveal key={v.title} delay={i * 0.08}>
                        <div data-testid={`valuest-block-${i}`} className="border-t-2 border-[#F0D99E] pt-7">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FBF5E6] border border-[#E5CD8E]/60 text-[#575834]">
                                <v.icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#1C1D1A] leading-snug">
                                {v.title}
                            </h3>
                            <p className="mt-2 text-[#52544D] text-[0.95rem] leading-relaxed">{v.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
