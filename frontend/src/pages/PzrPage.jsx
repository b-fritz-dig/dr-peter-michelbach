import { useEffect } from "react";
import { HeroP } from "@/components/pzr/HeroP";
import { ConceptP } from "@/components/pzr/ConceptP";
import { WhyP } from "@/components/pzr/WhyP";
import { ProcessP } from "@/components/pzr/ProcessP";
import { FaqP } from "@/components/pzr/FaqP";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function PzrPage() {
    useEffect(() => {
        document.title = "Professionelle Zahnreinigung Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroP />
            <Marquee />
            <ConceptP />
            <WhyP />
            <ProcessP />
            <Costs />
            <FaqP />
            <Testimonials />
            <Contact />
        </>
    );
}
