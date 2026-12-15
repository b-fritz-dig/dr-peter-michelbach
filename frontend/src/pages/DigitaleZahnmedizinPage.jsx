import { useEffect } from "react";
import { HeroD } from "@/components/digital/HeroD";
import { ConceptD } from "@/components/digital/ConceptD";
import { TopicsD } from "@/components/digital/TopicsD";
import { FaqD } from "@/components/digital/FaqD";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function DigitaleZahnmedizinPage() {
    useEffect(() => {
        document.title = "Digitale Zahnmedizin | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroD />
            <Marquee />
            <ConceptD />
            <TopicsD />
            <FaqD />
            <Testimonials />
            <Contact />
        </>
    );
}
