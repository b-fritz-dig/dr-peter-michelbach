import { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Explainer } from "@/components/Explainer";
import { Situations } from "@/components/Situations";
import { Planning } from "@/components/Planning";
import { BoneGraft } from "@/components/BoneGraft";
import { DigitalTech } from "@/components/DigitalTech";
import { Timeline } from "@/components/Timeline";
import { Costs } from "@/components/Costs";
import { Faq } from "@/components/Faq";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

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
        <div className="min-h-screen bg-white text-[#1C1D1A]">
            <Header />
            <main>
                <Hero />
                <Marquee />
                <Explainer />
                <Situations />
                <Planning />
                <BoneGraft />
                <DigitalTech />
                <Timeline />
                <Costs />
                <Faq />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
            <Toaster position="bottom-center" richColors closeButton />
        </div>
    );
}

export default App;
