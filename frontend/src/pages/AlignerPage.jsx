import { useEffect } from "react";
import { HeroA } from "@/components/aligner/HeroA";
import { ConceptA } from "@/components/aligner/ConceptA";
import { ForWhomA } from "@/components/aligner/ForWhomA";
import { ProcessA } from "@/components/aligner/ProcessA";
import { FaqA } from "@/components/aligner/FaqA";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function AlignerPage() {
    useEffect(() => {
        document.title = "Aligner Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroA />
            <Marquee />
            <ConceptA />
            <ForWhomA />
            <ProcessA />
            <Costs />
            <FaqA />
            <Testimonials />
            <Contact />
        </>
    );
}
