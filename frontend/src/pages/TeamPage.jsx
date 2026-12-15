import { useEffect } from "react";
import { HeroT } from "@/components/praxis/HeroT";
import { ValuesT } from "@/components/praxis/ValuesT";
import { AboutT } from "@/components/praxis/AboutT";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function TeamPage() {
    useEffect(() => {
        document.title = "Dr. Michelbach & Team | Zahnarztpraxis in Großbettlingen";
    }, []);

    return (
        <>
            <HeroT />
            <Marquee />
            <ValuesT />
            <AboutT />
            <Testimonials />
            <Contact />
        </>
    );
}
