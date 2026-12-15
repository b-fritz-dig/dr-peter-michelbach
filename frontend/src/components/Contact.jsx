import { useState } from "react";
import { MapPin, Phone, Mail, CalendarClock, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const API_URL = process.env.REACT_APP_BACKEND_URL;
const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Ulmenweg%201%2C%2072663%20Gro%C3%9Fbettlingen";

const inputClass =
    "w-full rounded-xl border border-white/25 bg-white/10 text-white placeholder:text-[#D2D3C4]/70 px-4 py-3.5 text-base focus:border-[#F0D99E] focus:bg-white/15 transition-colors duration-300";

export const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
    const [state, setState] = useState("idle"); // idle | sending | sent | error
    const [errorMsg, setErrorMsg] = useState("");

    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setState("sending");
        setErrorMsg("");
        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(
                    typeof data.detail === "string"
                        ? data.detail
                        : "Ihre Nachricht konnte nicht gesendet werden."
                );
            }
            setState("sent");
        } catch (err) {
            setErrorMsg(err.message || "Ihre Nachricht konnte nicht gesendet werden.");
            setState("error");
        }
    };

    return (
        <section id="kontakt" data-testid="contact-section" className="py-20 lg:py-32 bg-white" tabIndex={-1}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-[#575834] text-white px-6 py-14 sm:px-12 lg:px-20 lg:py-20">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border-[3rem] border-[#F0D99E]/15"
                        />
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative">
                            <div className="lg:col-span-5">
                                <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#F0D99E] flex items-center gap-3">
                                    <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                                    Ihr nächster Schritt
                                </p>
                                <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-snug">
                                    Lassen Sie uns über Ihre Möglichkeiten sprechen.
                                </h2>
                                <p className="mt-5 text-[#D2D3C4] leading-relaxed">
                                    Sie haben eine Frage oder möchten eine Beratung vereinbaren? Schreiben Sie
                                    uns gern über das Kontaktformular – Sie erhalten innerhalb von 24 Stunden
                                    eine fundierte Rückmeldung oder einen Termin.
                                </p>

                                <ul className="mt-8 space-y-5 text-[#D2D3C4]">
                                    <li className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                        <span>
                                            Zahnarztpraxis Dr. Michelbach &amp; Team
                                            <br />
                                            Ulmenweg 1 · 72663 Großbettlingen
                                            <br />
                                            <a
                                                data-testid="contact-maps-link"
                                                href={MAPS_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block mt-1 text-[#F0D99E] font-semibold border-b border-[#F0D99E]/60 hover:border-[#F0D99E] transition-colors duration-300"
                                            >
                                                Anfahrt über Google Maps
                                            </a>
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Phone className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                        <a
                                            data-testid="contact-phone-link"
                                            href="tel:+497022473790"
                                            className="hover:text-white transition-colors duration-300"
                                        >
                                            07022 47 379
                                        </a>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Mail className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                        <a
                                            data-testid="contact-email-link"
                                            href="mailto:praxis@dr-michelbach.de"
                                            className="hover:text-white transition-colors duration-300"
                                        >
                                            praxis@dr-michelbach.de
                                        </a>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CalendarClock className="w-5 h-5 mt-0.5 shrink-0 text-[#F0D99E]" aria-hidden="true" />
                                        <span>Wir freuen uns auf Sie – vereinbaren Sie ganz unkompliziert Ihren Termin.</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="lg:col-span-7">
                                {state === "sent" ? (
                                    <div
                                        data-testid="contact-success"
                                        className="h-full rounded-[1.75rem] bg-white/10 backdrop-blur-sm border border-[#F0D99E]/30 p-8 sm:p-10 flex flex-col items-start justify-center"
                                    >
                                        <CheckCircle2 className="w-10 h-10 text-[#F0D99E]" aria-hidden="true" />
                                        <h3 className="mt-5 text-xl sm:text-2xl font-semibold">
                                            Vielen Dank für Ihre Nachricht!
                                        </h3>
                                        <p className="mt-3 text-[#D2D3C4] leading-relaxed">
                                            Ihre Anfrage ist bei uns eingegangen. Sie erhalten innerhalb von 24
                                            Stunden eine fundierte Rückmeldung oder einen Terminvorschlag.
                                        </p>
                                    </div>
                                ) : (
                                    <form
                                        data-testid="contact-form"
                                        onSubmit={submit}
                                        className="rounded-[1.75rem] bg-white/10 backdrop-blur-sm border border-[#F0D99E]/30 p-7 sm:p-9"
                                    >
                                        <h3 className="text-lg font-bold">Kontaktformular</h3>
                                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#D2D3C4] mb-1.5">
                                                    Name *
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    data-testid="contact-form-name"
                                                    type="text"
                                                    required
                                                    minLength={2}
                                                    maxLength={120}
                                                    autoComplete="name"
                                                    value={form.name}
                                                    onChange={update("name")}
                                                    className={inputClass}
                                                    placeholder="Ihr Name"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#D2D3C4] mb-1.5">
                                                    E-Mail *
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    data-testid="contact-form-email"
                                                    type="email"
                                                    required
                                                    autoComplete="email"
                                                    value={form.email}
                                                    onChange={update("email")}
                                                    className={inputClass}
                                                    placeholder="ihre@email.de"
                                                />
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#D2D3C4] mb-1.5">
                                                Telefon (optional)
                                            </label>
                                            <input
                                                id="contact-phone"
                                                data-testid="contact-form-phone"
                                                type="tel"
                                                maxLength={60}
                                                autoComplete="tel"
                                                value={form.phone}
                                                onChange={update("phone")}
                                                className={inputClass}
                                                placeholder="Für Rückfragen"
                                            />
                                        </div>
                                        <div className="mt-4">
                                            <label htmlFor="contact-message" className="block text-sm font-semibold text-[#D2D3C4] mb-1.5">
                                                Ihre Nachricht *
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                data-testid="contact-form-message"
                                                required
                                                minLength={10}
                                                maxLength={3000}
                                                rows={5}
                                                value={form.message}
                                                onChange={update("message")}
                                                className={inputClass}
                                                placeholder="Worum geht es? Zum Beispiel: Beratung zu Zahnimplantaten, Wunschtermin, Fragen zur Behandlung …"
                                            />
                                        </div>
                                        {state === "error" && (
                                            <p data-testid="contact-form-error" role="alert" className="mt-4 text-sm text-[#F0D99E]">
                                                {errorMsg} Sie erreichen uns auch telefonisch unter 07022 47 379.
                                            </p>
                                        )}
                                        <button
                                            data-testid="contact-form-submit"
                                            type="submit"
                                            disabled={state === "sending"}
                                            className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#F0D99E] text-[#575834] font-bold px-7 py-4 hover:bg-[#E5CD8E] disabled:opacity-60 disabled:cursor-wait transition-colors duration-300"
                                        >
                                            <Send className="w-4 h-4" aria-hidden="true" />
                                            {state === "sending" ? "Wird gesendet …" : "Nachricht senden"}
                                        </button>
                                        <p className="mt-4 text-xs text-[#D2D3C4]/80 leading-relaxed">
                                            Ihre Angaben verwenden wir ausschließlich zur Beantwortung Ihrer
                                            Anfrage.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
