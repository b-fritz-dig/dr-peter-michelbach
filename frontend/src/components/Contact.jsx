import { MapPin, CalendarClock } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";

export const Contact = () => {
    const requestConsultation = () =>
        toast.info("Vorschau – Beratung anfragen", {
            description:
                "Die Kontaktaufnahme wird mit der Praxisübernahme im Januar 2027 freigeschaltet. Dieser Prototyp überträgt keine Daten.",
        });

    return (
        <section id="kontakt" data-testid="contact-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-[#575834] text-white px-6 py-14 sm:px-12 lg:px-20 lg:py-20">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border-[3rem] border-[#F0D99E]/15"
                        />
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative">
                            <div className="lg:col-span-7">
                                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#F0D99E] flex items-center gap-3">
                                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                                    Ihr nächster Schritt
                                </p>
                                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-snug">
                                    Lassen Sie uns über Ihre Möglichkeiten sprechen.
                                </h2>
                                <p className="mt-5 text-[#D2D3C4] leading-relaxed max-w-xl">
                                    Sie denken über Zahnimplantate nach oder möchten wissen, welche Versorgung
                                    zu Ihrer Situation passt? In einem persönlichen Beratungstermin nehmen wir
                                    uns Zeit für Ihre Fragen – unverbindlich und in Ruhe.
                                </p>
                                <button
                                    data-testid="contact-cta-beratung"
                                    onClick={requestConsultation}
                                    className="mt-8 inline-flex items-center rounded-full bg-[#F0D99E] text-[#575834] font-bold px-7 py-4 hover:bg-[#E5CD8E] transition-colors duration-300"
                                >
                                    Beratung anfragen
                                </button>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="rounded-[1.75rem] bg-white/10 backdrop-blur-sm border border-[#F0D99E]/30 p-7 sm:p-9">
                                    <h3 className="text-lg font-bold">Kontakt &amp; Standort</h3>
                                    <ul className="mt-5 space-y-4 text-[#D2D3C4]">
                                        <li className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                            <span>
                                                Zahnarztpraxis Dr. Michelbach &amp; Team
                                                <br />
                                                Standort: Großbettlingen
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CalendarClock className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                            <span>Praxisübernahme geplant für Januar 2027</span>
                                        </li>
                                    </ul>
                                    <p
                                        data-testid="contact-preview-note"
                                        className="mt-6 rounded-xl border border-[#F0D99E]/40 bg-[#575834]/60 px-4 py-3 text-xs leading-relaxed text-[#F0D99E]"
                                    >
                                        Vorschau: Diese Seite ist ein Design- und Inhaltsprototyp. Konkrete
                                        Kontaktdaten und die Terminbuchung folgen mit der Praxiseröffnung – es
                                        findet keine Datenübertragung statt.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
