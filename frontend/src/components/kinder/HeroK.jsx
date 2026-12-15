import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";

const TEAM_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/0aff2833c10b234a_Team.webp";

const MaskedLine = ({ children, delay, reduce }) => (
    <span className="block overflow-hidden pb-[0.08em]">
        <motion.span
            className="block"
            initial={reduce ? false : { y: "112%" }}
            animate={reduce ? undefined : { y: 0 }}
            transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.span>
    </span>
);

export const HeroK = () => {
    const reduce = useReducedMotion();

    return (
        <section data-testid="herok-section" className="relative overflow-hidden bg-white">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 -right-40 w-[24rem] h-[24rem] sm:w-[34rem] sm:h-[34rem] rounded-full bg-[#FBF5E6]"
            />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-8 sm:pt-10 pb-20 lg:pb-32">
                <nav aria-label="Brotkrumen" data-testid="breadcrumb" className="mb-10 lg:mb-14">
                    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#52544D]">
                        <li>
                            <Link to="/" data-testid="breadcrumb-startseite" className="hover:text-[#575834] transition-colors duration-300">
                                Startseite
                            </Link>
                        </li>
                        <li aria-hidden="true">
                            <ChevronRight className="w-3.5 h-3.5 text-[#575834]/50" />
                        </li>
                        <li>Für Sie</li>
                        <li aria-hidden="true">
                            <ChevronRight className="w-3.5 h-3.5 text-[#575834]/50" />
                        </li>
                        <li aria-current="page" className="text-[#575834] font-semibold">
                            Kinder &amp; Familien
                        </li>
                    </ol>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-7">
                        <motion.p
                            data-testid="herok-location-line"
                            initial={reduce ? false : { opacity: 0 }}
                            animate={reduce ? undefined : { opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3"
                        >
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Für Sie in Großbettlingen
                        </motion.p>

                        <h1
                            data-testid="herok-title"
                            className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-light text-[#575834] tracking-tight leading-[1.12]"
                        >
                            <MaskedLine delay={0.2} reduce={reduce}>
                                Zahnarzt für Kinder &amp; Familien
                            </MaskedLine>
                            <MaskedLine delay={0.32} reduce={reduce}>
                                in <span className="font-semibold">Großbettlingen</span>
                            </MaskedLine>
                        </h1>

                        <motion.p
                            data-testid="herok-leitgedanke"
                            initial={reduce ? false : { opacity: 0, y: 18 }}
                            animate={reduce ? undefined : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-6 text-xl sm:text-2xl font-light text-[#1C1D1A] leading-snug max-w-xl"
                        >
                            Zahngesundheit von Anfang an – entspannt für die ganze Familie.
                        </motion.p>

                        <motion.p
                            initial={reduce ? false : { opacity: 0, y: 18 }}
                            animate={reduce ? undefined : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-5 text-base sm:text-lg text-[#52544D] leading-relaxed max-w-xl"
                        >
                            Kinder sollen den Zahnarztbesuch als etwas Normales erleben – am besten ohne Angst
                            und ohne Druck. Bei uns lernen kleine Patientinnen und Patienten die Praxis
                            spielerisch kennen, und Eltern erhalten klare Antworten auf ihre Fragen.
                        </motion.p>

                        <motion.div
                            initial={reduce ? false : { opacity: 0, y: 18 }}
                            animate={reduce ? undefined : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-9 flex flex-wrap items-center gap-5"
                        >
                            <button
                                data-testid="herok-cta-primary"
                                onClick={() => scrollToId("kontakt")}
                                className="group inline-flex items-center gap-2.5 rounded-full bg-[#575834] text-white font-semibold px-7 py-4 hover:bg-[#444528] transition-colors duration-300"
                            >
                                Beratung anfragen
                                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                            <button
                                data-testid="herok-cta-secondary"
                                onClick={() => scrollToId("erster-besuch")}
                                className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-1 hover:border-[#575834] transition-colors duration-300"
                            >
                                Ersten Besuch kennenlernen
                            </button>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-5 relative">
                        <div
                            aria-hidden="true"
                            className="absolute -top-5 -left-5 sm:-top-7 sm:-left-7 w-full h-full rounded-[2rem] border-2 border-[#F0D99E]"
                        />
                        <motion.figure
                            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="relative rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-30px_rgba(87,88,52,0.35)]"
                        >
                            <img
                                src={TEAM_URL}
                                alt="Das Team der Zahnarztpraxis Dr. Michelbach"
                                className="w-full h-[26rem] sm:h-[32rem] object-cover"
                                loading="eager"
                            />
                        </motion.figure>
                        <motion.figcaption
                            initial={reduce ? false : { opacity: 0, y: 16 }}
                            animate={reduce ? undefined : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.05 }}
                            className="absolute -bottom-6 left-4 sm:-left-8 bg-white rounded-2xl border border-[#575834]/10 shadow-[0_18px_40px_-20px_rgba(87,88,52,0.35)] px-5 py-4"
                        >
                            <p className="text-sm font-bold text-[#575834]">Dr. Michelbach und sein Team</p>
                            <p className="text-xs text-[#52544D] mt-0.5">
                                Herzlich und geduldig – für Groß und Klein
                            </p>
                        </motion.figcaption>
                    </div>
                </div>
            </div>
        </section>
    );
};
