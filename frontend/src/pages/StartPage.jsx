import { useEffect } from "react";
import { HeroStart } from "@/components/start/HeroStart";
import { TreatmentsOverview } from "@/components/start/TreatmentsOverview";
import { TeamTeaser } from "@/components/start/TeamTeaser";
import { Marquee } from "@/components/Marquee";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function StartPage() {
    useEffect(() => {
        document.title = "Zahnarzt Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroStart />
            <Marquee />
            <TreatmentsOverview />
            <TeamTeaser />
            <Testimonials />
            <Contact />
        </>
    );
}
