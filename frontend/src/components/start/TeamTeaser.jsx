import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TEAM_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/0aff2833c10b234a_Team.webp";
const PORTRAIT_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/f65713ed6195167e_1Y0A2179.webp";

export const TeamTeaser = () => {
    const navigate = useNavigate();

    return (
        <section id="team" data-testid="team-teaser" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <Reveal>
                            <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                                <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                                Unsere Praxis
                            </p>
                            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                                Ein Team, das Sie gern wiedersehen
                            </h2>
                            <p className="mt-5 text-[#52544D] leading-relaxed">
                                Hinter unserer Praxis stehen Menschen, die Zahnmedizin mit Ruhe und Sorgfalt
                                verbinden. Viele Patientinnen und Patienten schätzen die herzliche Atmosphäre –
                                auch diejenigen, die mit Sorge zu uns kommen.
                            </p>
                            <p className="mt-4 text-[#52544D] leading-relaxed">
                                Lernen Sie Dr. Peter Michelbach und sein Team kennen – und erfahren Sie, wofür
                                wir stehen.
                            </p>
                            <button
                                data-testid="team-teaser-link"
                                onClick={() => navigate("/praxis-team")}
                                className="mt-6 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                            >
                                Dr. Michelbach &amp; Team kennenlernen
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </Reveal>
                    </div>
                    <div className="relative">
                        <Reveal>
                            <figure className="rounded-[2rem] overflow-hidden">
                                <img
                                    src={TEAM_URL}
                                    alt="Das Team der Zahnarztpraxis Dr. Michelbach"
                                    className="w-full h-72 sm:h-96 object-cover"
                                    loading="lazy"
                                />
                                <figcaption className="mt-3 text-xs text-[#52544D]">
                                    Dr. Michelbach und sein Team
                                </figcaption>
                            </figure>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <figure className="absolute -bottom-10 -left-4 sm:-left-10 w-40 sm:w-52 rounded-2xl overflow-hidden border-4 border-white shadow-[0_20px_45px_-25px_rgba(87,88,52,0.45)]">
                                <img
                                    src={PORTRAIT_URL}
                                    alt="Dr. Peter Michelbach in der Praxis"
                                    className="w-full h-40 sm:h-52 object-cover object-top"
                                    loading="lazy"
                                />
                            </figure>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};
