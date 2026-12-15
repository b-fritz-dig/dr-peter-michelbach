import { useEffect } from "react";
import { HeroL } from "@/components/labor/HeroL";
import { ConceptL } from "@/components/labor/ConceptL";
import { TopicsL } from "@/components/labor/TopicsL";
import { FaqL } from "@/components/labor/FaqL";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function PraxislaborPage() {
    useEffect(() => {
        document.title = "Praxislabor & Partnerlabore | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroL />
            <Marquee />
            <ConceptL />
            <TopicsL />
            <FaqL />
            <Testimonials />
            <Contact />
        </>
    );
}
