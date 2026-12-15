import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const VoiceAngst = () => (
    <section id="stimme" data-testid="voiceangst-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal>
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center justify-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Patientenstimme
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                </p>
            </Reveal>
            <Reveal delay={0.1}>
                <figure
                    data-testid="voiceangst-quote"
                    className="mt-10 rounded-[2rem] bg-[#FBF5E6] border border-[#E5CD8E]/60 px-8 py-12 sm:px-14 sm:py-16 text-center"
                >
                    <div
                        className="flex justify-center gap-1"
                        role="img"
                        aria-label="5 von 5 Sternen"
                        data-testid="voiceangst-stars"
                    >
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-[#575834] text-[#575834]" aria-hidden="true" />
                        ))}
                    </div>
                    <blockquote className="mt-8">
                        <p className="text-xl sm:text-2xl font-light text-[#1C1D1A] leading-relaxed">
                            „Man merkt sofort, dass er versteht, wie man mit Angstpatienten umgeht. Das ganze
                            Team ist herzlich, aufmerksam und immer gut gelaunt.“
                        </p>
                    </blockquote>
                    <figcaption className="mt-8">
                        <p className="font-bold text-[#575834]">Andreas Krauß</p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-[#52544D]/80">Auszug</p>
                    </figcaption>
                </figure>
            </Reveal>
            <Reveal delay={0.15}>
                <p className="mt-6 text-sm text-[#52544D] text-center leading-relaxed">
                    Auszug aus einer Bewertung zu einer Behandlung bei Dr. Michelbach und seinem Team.
                </p>
            </Reveal>
        </div>
    </section>
);
