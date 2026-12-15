import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ChevronRight, Clock3 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/Contact";
import { getArticle } from "@/components/ratgeber/articles";

export default function RatgeberArticlePage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const article = getArticle(slug);

    useEffect(() => {
        if (!article) {
            navigate("/ratgeber", { replace: true });
            return;
        }
        document.title = `${article.title} | Dr. Michelbach & Team`;
    }, [article, navigate]);

    if (!article) return null;

    return (
        <>
            <article data-testid="ratgeber-article-page" className="py-16 lg:py-24 bg-white" tabIndex={-1}>
                <div className="max-w-3xl mx-auto px-4 sm:px-8">
                    <Reveal>
                        <nav aria-label="Brotkrumen" data-testid="breadcrumb" className="mb-10">
                            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#52544D]">
                                <li>
                                    <button
                                        data-testid="article-breadcrumb-ratgeber"
                                        onClick={() => navigate("/ratgeber")}
                                        className="hover:text-[#575834] transition-colors duration-300"
                                    >
                                        Ratgeber
                                    </button>
                                </li>
                                <li aria-hidden="true">
                                    <ChevronRight className="w-3.5 h-3.5 text-[#575834]/50" />
                                </li>
                                <li aria-current="page" className="text-[#575834] font-semibold">
                                    {article.title}
                                </li>
                            </ol>
                        </nav>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#575834] tracking-tight leading-tight">
                            {article.title}
                        </h1>
                        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#52544D]/80">
                            <Clock3 className="w-4 h-4" aria-hidden="true" />
                            ca. {article.minutes} Min. Lesezeit · Stand: Dezember 2026
                        </p>
                        <p className="mt-6 text-lg text-[#52544D] leading-relaxed border-l-2 border-[#F0D99E] pl-6">
                            {article.teaser}
                        </p>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <div className="mt-12 space-y-12">
                            {article.sections.map((s, i) => (
                                <section key={s.heading} data-testid={`article-section-${i}`}>
                                    <h2 className="text-xl sm:text-2xl font-semibold text-[#575834] leading-snug">
                                        {s.heading}
                                    </h2>
                                    {s.body.map((p, j) => (
                                        <p key={j} className="mt-4 text-[#52544D] leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                                </section>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <div className="mt-14 rounded-[1.75rem] bg-[#FBF5E6] border border-[#E5CD8E]/70 p-7 sm:p-9">
                            <h2 className="text-lg font-bold text-[#575834]">Passend dazu</h2>
                            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                                {article.links.map((l) => (
                                    <button
                                        key={l.to}
                                        data-testid={`article-link-${l.to.replace(/\//g, "").replace(/#/g, "-") || "start"}`}
                                        onClick={() => navigate(l.to)}
                                        className="inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                                    >
                                        {l.label}
                                        <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                ))}
                            </div>
                            <p className="mt-5 text-sm text-[#52544D] leading-relaxed">
                                Hinweis: Dieser Artikel ersetzt keine persönliche Beratung. Was für Ihre
                                Situation gilt, besprechen wir gern in einem Termin.
                            </p>
                        </div>
                        <button
                            data-testid="article-back"
                            onClick={() => navigate("/ratgeber")}
                            className="mt-10 inline-flex items-center gap-2 text-[#575834] font-semibold border-b-2 border-[#F0D99E] pb-0.5 hover:border-[#575834] transition-colors duration-300"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Alle Artikel
                        </button>
                    </Reveal>
                </div>
            </article>
            <Contact />
        </>
    );
}
