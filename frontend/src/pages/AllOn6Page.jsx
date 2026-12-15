import { useEffect } from "react";
import { Hero6 } from "@/components/allon6/Hero6";
import { Concept6 } from "@/components/allon6/Concept6";
import { Candidates6 } from "@/components/allon6/Candidates6";
import { Process6 } from "@/components/allon6/Process6";
import { Faq6 } from "@/components/allon6/Faq6";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function AllOn6Page() {
    useEffect(() => {
        document.title = "All-on-6 Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <Hero6 />
            <Marquee />
            <Concept6 />
            <Candidates6 />
            <Process6 />
            <Costs />
            <Faq6 />
            <Testimonials />
            <Contact />
        </>
    );
}
