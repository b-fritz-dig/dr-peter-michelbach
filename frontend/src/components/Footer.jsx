import { previewToast } from "@/components/Situations";

const SIGNET_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/66444551c654dab1_SignetDrMichelbachFarbe.jpg";

const COLUMNS = [
    {
        title: "Behandlungen",
        links: [
            "Professionelle Zahnreinigung",
            "Zahnimplantate / Implantologie",
            "All-on-6",
            "Hochwertiger Zahnersatz",
            "Zahnerhalt & Zahnfüllungen",
            "Aligner",
        ],
    },
    {
        title: "Für Sie",
        links: ["Kinder & Familien", "Angstpatienten"],
    },
    {
        title: "Unsere Praxis",
        links: ["Dr. Michelbach & Team", "Praxislabor & Partnerlabore", "Digitale Zahnmedizin"],
    },
    {
        title: "Service",
        links: ["Ratgeber", "Kontakt & Termin", "Anfahrt"],
    },
];

export const Footer = () => (
    <footer data-testid="footer" className="bg-[#575834] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-16 lg:pt-24 pb-10">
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
                    <p className="text-[#D2D3C4] text-sm mt-1.5">Großbettlingen</p>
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
                                <li key={link}>
                                    <button
                                        data-testid={`footer-link-${link
                                            .toLowerCase()
                                            .replace(/[^a-z0-9]+/g, "-")
                                            .replace(/(^-|-$)/g, "")}`}
                                        onClick={previewToast}
                                        className="text-left text-[#D2D3C4] hover:text-white transition-colors duration-300 text-[0.95rem] leading-relaxed"
                                    >
                                        {link}
                                    </button>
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
                        onClick={previewToast}
                        className="text-sm text-[#D2D3C4] hover:text-white transition-colors duration-300"
                    >
                        Impressum
                    </button>
                    <span aria-hidden="true" className="text-[#F0D99E]/60">
                        ·
                    </span>
                    <button
                        data-testid="footer-link-datenschutz"
                        onClick={previewToast}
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
