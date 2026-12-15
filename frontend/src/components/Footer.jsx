import { useNavigate } from "react-router-dom";
import { previewToast } from "@/components/Situations";

const SIGNET_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/66444551c654dab1_SignetDrMichelbachFarbe.jpg";

const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Ulmenweg%201%2C%2072663%20Gro%C3%9Fbettlingen";

const COLUMNS = [
    {
        title: "Behandlungen",
        links: [
            { label: "Professionelle Zahnreinigung", to: "/professionelle-zahnreinigung" },
            { label: "Zahnimplantate / Implantologie", to: "/zahnimplantate" },
            { label: "All-on-6", to: "/all-on-6" },
            { label: "Hochwertiger Zahnersatz", to: "/hochwertiger-zahnersatz" },
            { label: "Zahnerhalt & Zahnfüllungen", to: "/zahnerhalt-zahnfuellungen" },
            { label: "Aligner", to: "/aligner" },
        ],
    },
    {
        title: "Für Sie",
        links: [{ label: "Kinder & Familien", to: "/kinder-familien" }, { label: "Angstpatienten", to: "/angstpatienten" }],
    },
    {
        title: "Unsere Praxis",
        links: [
            { label: "Dr. Michelbach & Team", to: "/praxis-team" },
            { label: "Praxislabor & Partnerlabore", to: "/praxislabor" },
            { label: "Digitale Zahnmedizin", to: "/digitale-zahnmedizin" },
        ],
    },
    {
        title: "Service",
        links: [
            { label: "Ratgeber", to: "/ratgeber" },
            { label: "Kontakt & Termin", to: "/#kontakt" },
            { label: "Anfahrt", href: MAPS_URL },
        ],
    },
];

const slugify = (s) =>
    s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

export const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer data-testid="footer" className="bg-[#575834] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-16 lg:pt-24 pb-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 md:gap-12">
                    <div className="flex items-center gap-5">
                        <img
                            src={SIGNET_URL}
                            alt="Signet Dr. Michelbach & Team"
                            data-testid="footer-logo-signet"
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover"
                        />
                        <div>
                            <p className="font-bold tracking-[0.18em] text-sm sm:text-base uppercase">
                                Dr. Michelbach &amp; Team
                            </p>
                            <p className="text-[#F0D99E] text-xs sm:text-sm tracking-[0.28em] mt-1 uppercase">
                                Zahnmedizin | Implantologie
                            </p>
                            <p className="text-[#D2D3C4] text-sm mt-1.5">
                                Ulmenweg 1 · 72663 Großbettlingen
                            </p>
                            <p className="text-[#D2D3C4] text-sm mt-1">
                                <a href="tel:+497022473790" className="hover:text-white transition-colors duration-300">
                                    07022 47 379
                                </a>
                                {" · "}
                                <a
                                    href="mailto:praxis@dr-michelbach.de"
                                    className="hover:text-white transition-colors duration-300"
                                >
                                    praxis@dr-michelbach.de
                                </a>
                            </p>
                        </div>
                    </div>
                    <div data-testid="footer-opening-hours" className="text-sm md:text-right md:pt-1">
                        <p className="font-semibold text-white">
                            Öffnungszeiten{" "}
                            <span className="font-normal italic text-[#D2D3C4]/70">(Platzhalter)</span>
                        </p>
                        <p className="mt-1.5 text-[#D2D3C4] leading-relaxed">
                            Mo, Di, Do: 08:00–18:00 Uhr
                            <br />
                            Mi, Fr: 08:00–13:00 Uhr
                            <br />
                            Sa, So &amp; Feiertage: geschlossen
                        </p>
                    </div>
                </div>

                <div className="mt-12 pt-12 border-t border-[#F0D99E]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {COLUMNS.map((col) => (
                        <nav key={col.title} aria-label={`Footer: ${col.title}`}>
                            <h3 className="text-[#F0D99E] text-xs uppercase tracking-[0.22em] font-bold">
                                {col.title}
                            </h3>
                            <ul className="mt-5 space-y-3">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        {link.href ? (
                                            <a
                                                data-testid={`footer-link-${slugify(link.label)}`}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block text-left text-[#D2D3C4] hover:text-white transition-colors duration-300 text-[0.95rem] leading-relaxed"
                                            >
                                                {link.label}
                                            </a>
                                        ) : (
                                            <button
                                                data-testid={`footer-link-${slugify(link.label)}`}
                                                onClick={() => (link.to ? navigate(link.to) : previewToast())}
                                                className="text-left text-[#D2D3C4] hover:text-white transition-colors duration-300 text-[0.95rem] leading-relaxed"
                                            >
                                                {link.label}
                                            </button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div className="mt-14 pt-8 border-t border-[#F0D99E]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                        <button
                            data-testid="footer-link-impressum"
                            onClick={() => navigate("/impressum")}
                            className="text-sm text-[#D2D3C4] hover:text-white transition-colors duration-300"
                        >
                            Impressum
                        </button>
                        <span aria-hidden="true" className="text-[#F0D99E]/60">
                            ·
                        </span>
                        <button
                            data-testid="footer-link-datenschutz"
                            onClick={() => navigate("/datenschutz")}
                            className="text-sm text-[#D2D3C4] hover:text-white transition-colors duration-300"
                        >
                            Datenschutz
                        </button>
                    </div>
                    <p className="text-xs text-[#D2D3C4]/80">
                        Design-Prototyp · © 2026 Dr. Michelbach &amp; Team
                    </p>
                </div>
            </div>
        </footer>
    );
};
