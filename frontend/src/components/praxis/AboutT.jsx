import { Reveal } from "@/components/Reveal";

const TEAM_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/0aff2833c10b234a_Team.webp";

export const AboutT = () => (
    <section id="team" data-testid="aboutt-section" className="py-20 lg:py-32 bg-[#FDFCF7]" tabIndex={-1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 space-y-20 lg:space-y-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
                <div>
                    <Reveal>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Das Team
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Menschen, die Sie gern wiedersehen
                        </h2>
                        <p className="mt-5 text-[#52544D] leading-relaxed">
                            Von der Terminplanung bis zur Behandlung: Bei uns treffen Sie auf ein Team, das
                            freundlich, aufmerksam und gut gelaunt arbeitet. Viele Patientinnen und Patienten
                            schätzen besonders die ruhige, herzliche Atmosphäre – auch diejenigen, die mit
                            Sorge zu uns kommen.
                        </p>
                        <p className="mt-4 text-[#52544D] leading-relaxed">
                            Dr. Peter Michelbach verbindet Zahnmedizin und Implantologie mit einer persönlichen,
                            verständlichen Beratung. Ihm ist wichtig, dass Sie jede Entscheidung verstehen – und
                            sich in unserer Praxis wohlfühlen.
                        </p>
                    </Reveal>
                </div>
            </div>

            <Reveal>
                <div className="rounded-[2rem] bg-white border border-[#E5CD8E]/70 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Ihre Praxis in Großbettlingen
                        </p>
                        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#575834] tracking-tight leading-snug">
                            Herzlich willkommen bei Dr. Michelbach &amp; Team
                        </h2>
                        <p className="mt-4 text-[#52544D] leading-relaxed max-w-2xl">
                            Dr. Michelbach &amp; Team empfangen Sie in der Zahnarztpraxis am Ulmenweg in
                            Großbettlingen. Termine vereinbaren Sie telefonisch, per E-Mail oder ganz
                            unkompliziert über unser Kontaktformular.
                        </p>
                    </div>
                    <div className="lg:col-span-4 lg:text-right">
                        <p className="inline-block rounded-2xl bg-[#FBF5E6] border border-[#E5CD8E]/60 px-6 py-5">
                            <span className="block text-3xl font-light text-[#575834]">Am Ulmenweg 1</span>
                            <span className="block text-sm text-[#52544D] mt-1">
                                72663 Großbettlingen
                            </span>
                        </p>
                    </div>
                </div>
            </Reveal>
        </div>
    </section>
);
