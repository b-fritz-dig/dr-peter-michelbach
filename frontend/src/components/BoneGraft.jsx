import { Reveal } from "@/components/Reveal";

export const BoneGraft = () => (
    <section
        id="knochenaufbau"
        data-testid="bone-graft-section"
        className="py-20 lg:py-28 bg-[#FDFCF7]"
        tabIndex={-1}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <Reveal className="lg:col-span-5">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                        <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                        Teil der Planung
                    </p>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                        Knochenaufbau – auch mit Eigenblut
                    </h2>
                </Reveal>
                <div className="lg:col-span-7 space-y-5">
                    <Reveal delay={0.05}>
                        <p className="text-[#52544D] leading-relaxed">
                            Ob ein Implantat sicher trägt, hängt wesentlich vom vorhandenen Kieferknochen ab.
                            Deshalb ist die Knochensituation fester Bestandteil unserer Diagnostik und Planung.
                            Hat sich der Knochen nach einem Zahnverlust zurückgebildet, kann je nach
                            Ausgangssituation ein Knochenaufbau sinnvoll sein.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-[#52544D] leading-relaxed">
                            In unserer Praxis bieten wir dabei auch Verfahren an, die mit{" "}
                            <strong className="text-[#1C1D1A] font-semibold">Eigenblut</strong> arbeiten: Aus
                            einer kleinen Blutprobe werden körpereigene Bestandteile gewonnen, die den
                            Knochenaufbau unterstützen können. Ob und welches Verfahren für Sie infrage kommt,
                            besprechen wir persönlich – nach Befund und ausführlicher Aufklärung.
                        </p>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <p className="text-sm text-[#52544D]/90 leading-relaxed border-l-2 border-[#F0D99E] pl-5">
                            Nicht jede Implantatbehandlung erfordert einen Knochenaufbau. Häufig ist das
                            Knochenangebot ausreichend – das klärt die individuelle Diagnostik.
                        </p>
                    </Reveal>
                </div>
            </div>
        </div>
    </section>
);
