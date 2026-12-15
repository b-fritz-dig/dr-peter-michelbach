import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const LegalLayout = ({ title, children, testid, note }) => {
    const navigate = useNavigate();

    return (
        <section data-testid={testid} className="py-16 lg:py-24 bg-white" tabIndex={-1}>
            <div className="max-w-3xl mx-auto px-4 sm:px-8">
                <Reveal>
                    <button
                        data-testid={`${testid}-back`}
                        onClick={() => navigate("/")}
                        className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Zurück zur Übersicht
                    </button>
                    <h1 className="mt-8 text-3xl sm:text-4xl lg:text-5xl font-light text-[#575834] tracking-tight leading-tight">
                        {title}
                    </h1>
                    <p
                        data-testid={`${testid}-draft-note`}
                        className="mt-6 rounded-xl bg-[#FBF5E6] border border-[#E5CD8E]/70 px-5 py-4 text-sm text-[#52544D] leading-relaxed"
                    >
                        {note ||
                            "Entwurf für den Design- und Inhaltsprototyp (Stand: Dezember 2026). Vor Veröffentlichung müssen diese Angaben vollständig ergänzt und rechtlich geprüft werden."}
                    </p>
                </Reveal>
                <Reveal delay={0.1}>
                    <div className="mt-10 space-y-10 text-[#52544D] leading-relaxed [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-semibold [&_h2]:text-[#575834] [&_h2]:mb-3 [&_a]:text-[#575834] [&_a]:font-semibold [&_a]:underline [&_a]:decoration-[#F0D99E] [&_a]:decoration-2 [&_a]:underline-offset-4">
                        {children}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
