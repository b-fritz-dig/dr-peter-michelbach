import { useEffect } from "react";
import { HeroE } from "@/components/zahnerhalt/HeroE";
import { ConceptE } from "@/components/zahnerhalt/ConceptE";
import { TopicsE } from "@/components/zahnerhalt/TopicsE";
import { ProcessE } from "@/components/zahnerhalt/ProcessE";
import { FaqE } from "@/components/zahnerhalt/FaqE";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function ZahnerhaltPage() {
    useEffect(() => {
        document.title = "Zahnerhalt & Zahnfüllungen Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroE />
            <Marquee />
            <ConceptE />
            <TopicsE />
            <ProcessE />
            <Costs />
            <FaqE />
            <Testimonials />
            <Contact />
        </>
    );
}
