import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, ChevronRight, Clock3 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { Contact } from "@/components/Contact";
import { ARTICLES } from "@/components/ratgeber/articles";

export default function RatgeberPage() {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Ratgeber | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <section data-testid="ratgeber-page" className="relative overflow-hidden bg-white py-16 lg:py-24">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-40 -right-40 w-[24rem] h-[24rem] sm:w-[34rem] sm:h-[34rem] rounded-full bg-[#FBF5E6]"
                />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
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
                            <li aria-current="page" className="text-[#575834] font-semibold">
                                Ratgeber
                            </li>
                        </ol>
                    </nav>

                    <Reveal className="max-w-2xl">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#575834] flex items-center gap-3">
                            <span aria-hidden="true" className="inline-block w-8 h-[2px] bg-[#F0D99E]" />
                            Gut zu wissen
                        </p>
                        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-light text-[#575834] tracking-tight leading-[1.12]">
                            Ratgeber für Ihre{" "}
                            <span className="font-semibold">Zahngesundheit</span>
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-[#52544D] leading-relaxed">
                            Verständlich erklärt, sachlich geschrieben: Hier finden Sie Antworten rund um
                            Implantate, Zahnersatz, Vorsorge und den entspannten Praxisbesuch.
                        </p>
                    </Reveal>

                    <div className="mt-12 lg:mt-16">
                        {ARTICLES.map((a, i) => (
                            <Reveal key={a.slug} delay={i * 0.08}>
                                <article
                                    data-testid={`ratgeber-article-${a.slug}`}
                                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9 lg:py-12 border-t border-[#575834]/15 last:border-b items-start"
                                >
                                    <div className="md:col-span-2">
                                        <span className="text-4xl lg:text-5xl font-light text-[#F0D99E] group-hover:text-[#E5CD8E] transition-colors duration-300">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <div className="md:col-span-10">
                                        <h2 className="text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                            {a.title}
                                        </h2>
                                        <p className="mt-3 text-[#52544D] leading-relaxed max-w-2xl">
                                            {a.teaser}
                                        </p>
                                        <div className="mt-4 flex flex-wrap items-center gap-5">
                                            <button
                                                data-testid={`ratgeber-read-${a.slug}`}
                                                onClick={() => navigate(`/ratgeber/${a.slug}`)}
                                                className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                            >
                                                Artikel lesen
                                                <ArrowUpRight className="w-4 h-4" />
                                            </button>
                                            <span className="inline-flex items-center gap-1.5 text-sm text-[#52544D]/80">
                                                <Clock3 className="w-4 h-4" aria-hidden="true" />
                                                ca. {a.minutes} Min. Lesezeit
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
            <Marquee />
            <Contact />
        </>
    );
}
