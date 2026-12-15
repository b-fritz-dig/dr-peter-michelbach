import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { scrollToId } from "@/lib/scroll";

const LOGO_URL =
    "https://customer-assets-0z36b82j.emergentagent.net/job_7d42be1c-d67c-41be-aaaa-d8bde8d43ae9/artifacts/260919ab1103560c_LogoDrMichelbach.webp";

export const NAV_ITEMS = [
    { label: "Behandlungen", target: "versorgung", testid: "nav-behandlungen" },
    { label: "Für Sie", to: "/angstpatienten", testid: "nav-fuer-sie" },
    { label: "Unsere Praxis", to: "/praxis-team", testid: "nav-unsere-praxis" },
    { label: "Ratgeber", to: "/ratgeber", testid: "nav-ratgeber" },
    { label: "Kontakt", target: "kontakt", testid: "nav-kontakt" },
];

export const Header = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const go = (item) => {
        setOpen(false);
        if (item.to) {
            navigate(item.to);
        } else if (document.getElementById(item.target)) {
            scrollToId(item.target);
        } else {
            navigate(`/#${item.target}`);
        }
    };

    const goHome = () => {
        setOpen(false);
        navigate("/");
    };

    return (
        <>
            <div
                data-testid="prototype-notice-bar"
                className="bg-[#FBF5E6] text-[#575834] text-center text-xs sm:text-sm font-semibold tracking-wide px-4 py-2 border-b border-[#E5CD8E]/60"
            >
                Design- und Inhaltsprototyp · Praxisübernahme in Großbettlingen geplant für Januar 2027
            </div>
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#575834]/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 h-20 sm:h-24 flex items-center justify-between gap-6">
                    <button
                        data-testid="header-logo"
                        aria-label="Zur Implantologie-Startseite – Dr. Michelbach & Team"
                        onClick={goHome}
                        className="shrink-0"
                    >
                        <img
                            src={LOGO_URL}
                            alt="Dr. Michelbach & Team – Zahnmedizin | Implantologie"
                            className="h-10 sm:h-14 w-auto"
                        />
                    </button>

                    <nav aria-label="Hauptnavigation" className="hidden lg:flex items-center gap-8">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.testid}
                                data-testid={item.testid}
                                onClick={() => go(item)}
                                className="text-[#575834] font-semibold text-[0.95rem] tracking-wide hover:text-[#444528] transition-colors duration-300 relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#F0D99E] after:transition-[width] after:duration-300 hover:after:w-full"
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <button
                            data-testid="cta-header-beratung"
                            onClick={() => go({ target: "kontakt" })}
                            className="hidden sm:inline-flex items-center rounded-full bg-[#575834] text-white font-semibold text-[0.95rem] px-6 py-3 hover:bg-[#444528] transition-colors duration-300"
                        >
                            Beratung anfragen
                        </button>
                        <button
                            data-testid="mobile-menu-toggle"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? "Menü schließen" : "Menü öffnen"}
                            onClick={() => setOpen((v) => !v)}
                            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#575834]/25 text-[#575834]"
                        >
                            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {open && (
                    <div
                        id="mobile-menu"
                        data-testid="mobile-menu"
                        className="lg:hidden border-t border-[#575834]/10 bg-white"
                    >
                        <nav aria-label="Mobile Navigation" className="px-4 sm:px-8 py-4 flex flex-col">
                            {NAV_ITEMS.map((item) => (
                                <button
                                    key={item.testid}
                                    data-testid={`${item.testid}-mobile`}
                                    onClick={() => go(item)}
                                    className="text-left text-[#575834] font-semibold text-lg py-3.5 border-b border-[#575834]/10 last:border-0"
                                >
                                    {item.label}
                                </button>
                            ))}
                            <button
                                data-testid="cta-header-beratung-mobile"
                                onClick={() => go({ target: "kontakt" })}
                                className="mt-4 mb-2 inline-flex justify-center items-center rounded-full bg-[#575834] text-white font-semibold px-6 py-3.5"
                            >
                                Beratung anfragen
                            </button>
                        </nav>
                    </div>
                )}
            </header>
        </>
    );
};
