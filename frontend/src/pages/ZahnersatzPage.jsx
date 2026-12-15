import { useEffect } from "react";
import { HeroZ } from "@/components/zahnersatz/HeroZ";
import { ConceptZ } from "@/components/zahnersatz/ConceptZ";
import { TypesZ } from "@/components/zahnersatz/TypesZ";
import { LabZ } from "@/components/zahnersatz/LabZ";
import { ProcessZ } from "@/components/zahnersatz/ProcessZ";
import { FaqZ } from "@/components/zahnersatz/FaqZ";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function ZahnersatzPage() {
    useEffect(() => {
        document.title = "Hochwertiger Zahnersatz Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroZ />
            <Marquee />
            <ConceptZ />
            <TypesZ />
            <LabZ />
            <ProcessZ />
            <Costs />
            <FaqZ />
            <Testimonials />
            <Contact />
        </>
    );
}
