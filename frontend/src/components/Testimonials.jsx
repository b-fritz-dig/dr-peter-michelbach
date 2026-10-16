import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const REVIEWS = [
    {
        name: "Petra Weiser",
        quote: "Beste Praxis… super nettes Team. Fachlich top.. würde mehr Sterne vergeben.",
    },
    {
        name: "Ute Baumann",
        quote: "Es war das erste Mal, dass ich beim Zahnarzt gelacht habe. Vielen lieben Dank an Herrn Dr. Michelbach und dem ganzen Team.",
    },
    {
        name: "Andreas Krauß",
        quote: "Man merkt sofort, dass er versteht, wie man mit Angstpatienten umgeht. Das ganze Team ist herzlich, aufmerksam und immer gut gelaunt.",
    },
];

const Stars = ({ testid }) => (
    <div data-testid={testid} className="flex justify-center gap-1" role="img" aria-label="5 von 5 Sternen">
        {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#575834] text-[#575834]" aria-hidden="true" />
        ))}
    </div>
);

export const Testimonials = () => (
    <section id="stimmen" data-testid="testimonials-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <Reveal className="max-w-2xl mx-auto text-center">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center justify-center gap-3">
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Patientenstimmen
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                </p>
                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                    Das sagen meine Patientinnen und Patienten über mich
                </h2>
                <p className="mt-4 text-sm text-[#52544D] leading-relaxed">
                    Auszüge aus Bewertungen zu Behandlungen bei Dr. Michelbach und seinem Team.
                </p>
            </Reveal>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((r, i) => (
                    <Reveal key={r.name} delay={i * 0.09}>
                        <figure
                            data-testid={`review-card-${i}`}
                            className="h-full flex flex-col justify-between rounded-[1.75rem] bg-white border border-[#575834]/12 shadow-[0_20px_50px_-30px_rgba(87,88,52,0.3)] px-8 py-10 text-center"
                        >
                            <div>
                                <Stars testid={`review-stars-${i}`} />
                                <blockquote className="mt-6">
                                    <p className="text-lg font-light text-[#1C1D1A] leading-relaxed">
                                        „{r.quote}“
                                    </p>
                                </blockquote>
                            </div>
                            <figcaption className="mt-8">
                                <p className="font-bold text-[#575834]">{r.name}</p>
                                <p className="mt-1 text-xs uppercase tracking-widest text-[#52544D]/80">
                                    Auszug
                                </p>
                            </figcaption>
                        </figure>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
