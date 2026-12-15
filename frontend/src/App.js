import { useEffect } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import StartPage from "@/pages/StartPage";
import ImplantatePage from "@/pages/ImplantatePage";
import AllOn6Page from "@/pages/AllOn6Page";
import ZahnersatzPage from "@/pages/ZahnersatzPage";
import PzrPage from "@/pages/PzrPage";
import ZahnerhaltPage from "@/pages/ZahnerhaltPage";
import AlignerPage from "@/pages/AlignerPage";
import AngstpatientenPage from "@/pages/AngstpatientenPage";
import KinderPage from "@/pages/KinderPage";
import TeamPage from "@/pages/TeamPage";
import PraxislaborPage from "@/pages/PraxislaborPage";
import DigitaleZahnmedizinPage from "@/pages/DigitaleZahnmedizinPage";
import ImpressumPage from "@/pages/ImpressumPage";
import DatenschutzPage from "@/pages/DatenschutzPage";
import RatgeberPage from "@/pages/RatgeberPage";
import RatgeberArticlePage from "@/pages/RatgeberArticlePage";

const ScrollManager = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) {
            const id = hash.slice(1);
            const timer = setTimeout(() => {
                const el = document.getElementById(id);
                if (!el) return;
                if (window.__lenis) window.__lenis.scrollTo(el, { offset: -96, duration: 1.2 });
                else el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 150);
            return () => clearTimeout(timer);
        }
        if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
        return undefined;
    }, [pathname, hash]);
    return null;
};

function App() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        window.__lenis = lenis;
        let rafId;
        const loop = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white text-[#1C1D1A]">
                <ScrollManager />
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<StartPage />} />
                        <Route path="/zahnimplantate" element={<ImplantatePage />} />
                        <Route path="/all-on-6" element={<AllOn6Page />} />
                        <Route path="/hochwertiger-zahnersatz" element={<ZahnersatzPage />} />
                        <Route path="/professionelle-zahnreinigung" element={<PzrPage />} />
                        <Route path="/zahnerhalt-zahnfuellungen" element={<ZahnerhaltPage />} />
                        <Route path="/aligner" element={<AlignerPage />} />
                        <Route path="/angstpatienten" element={<AngstpatientenPage />} />
                        <Route path="/kinder-familien" element={<KinderPage />} />
                        <Route path="/praxis-team" element={<TeamPage />} />
                        <Route path="/praxislabor" element={<PraxislaborPage />} />
                        <Route path="/digitale-zahnmedizin" element={<DigitaleZahnmedizinPage />} />
                        <Route path="/impressum" element={<ImpressumPage />} />
                        <Route path="/datenschutz" element={<DatenschutzPage />} />
                        <Route path="/ratgeber" element={<RatgeberPage />} />
                        <Route path="/ratgeber/:slug" element={<RatgeberArticlePage />} />
                    </Routes>
                </main>
                <Footer />
                <Toaster position="bottom-center" richColors closeButton />
            </div>
        </BrowserRouter>
    );
}

export default App;
