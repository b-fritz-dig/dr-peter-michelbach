import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

export const HeroStart = () => {
    const reduce = useReducedMotion();

    return (
        <section
            data-testid="hero-start-section"
            className="relative overflow-hidden bg-[#575834] text-white min-h-[88vh] flex items-center"
        >
            {reduce ? (
                <img
                    src={TEAM_URL}
                    alt="Das Team der Zahnarztpraxis Dr. Michelbach"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            ) : (
                <video
                    data-testid="hero-start-video"
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/praxis-hero-video.mp4"
                    poster={TEAM_URL}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                    tabIndex={-1}
                />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-[#575834]/70" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-24 lg:py-32 w-full">
                <motion.p
                    data-testid="hero-start-overline"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={reduce ? undefined : { opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-xs uppercase tracking-[0.22em] font-bold text-[#F0D99E] flex items-center gap-3"
                >
                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                    Vertraute Praxis – neues Kapitel
                </motion.p>

                <h1
                    data-testid="hero-start-title"
                    className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12] max-w-4xl"
                >
                    <MaskedLine delay={0.2} reduce={reduce}>
                        Dr. Michelbach &amp; Team –
                    </MaskedLine>
                    <MaskedLine delay={0.32} reduce={reduce}>
                        Ihre <span className="font-semibold">Zahnarztpraxis in Großbettlingen</span>
                    </MaskedLine>
                </h1>

                <motion.p
                    data-testid="hero-start-leitgedanke"
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 text-xl sm:text-2xl font-light text-[#F3F3EA] leading-snug max-w-2xl"
                >
                    Zahnmedizin und Implantologie – persönlich, ruhig und verständlich.
                </motion.p>

                <motion.p
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 text-base sm:text-lg text-[#D2D3C4] leading-relaxed max-w-2xl"
                >
                    Ab Januar 2027 übernehmen Dr. Peter Michelbach und sein Team die Praxis am Ulmenweg. Wir
                    freuen uns auf Sie – vom ersten Check-up bis zur implantologischen Versorgung.
                </motion.p>

                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-9 flex flex-wrap items-center gap-5"
                >
                    <button
                        data-testid="hero-start-cta-primary"
                        onClick={() => scrollToId("kontakt")}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-[#F0D99E] text-[#575834] font-bold px-7 py-4 hover:bg-[#E5CD8E] transition-colors duration-300"
                    >
                        Beratung anfragen
                        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    <button
                        data-testid="hero-start-cta-secondary"
                        onClick={() => scrollToId("behandlungen")}
                        className="inline-flex items-center gap-2 text-white font-semibold border-b-2 border-[#F0D99E] pb-1 hover:border-white transition-colors duration-300"
                    >
                        Behandlungen entdecken
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
