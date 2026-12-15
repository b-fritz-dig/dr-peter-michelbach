import { useEffect } from "react";
import { HeroK } from "@/components/kinder/HeroK";
import { ConceptK } from "@/components/kinder/ConceptK";
import { TopicsK } from "@/components/kinder/TopicsK";
import { ProcessK } from "@/components/kinder/ProcessK";
import { FaqK } from "@/components/kinder/FaqK";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function KinderPage() {
    useEffect(() => {
        document.title = "Kinder & Familien Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroK />
            <Marquee />
            <ConceptK />
            <TopicsK />
            <ProcessK />
            <Costs />
            <FaqK />
            <Testimonials />
            <Contact />
        </>
    );
}
