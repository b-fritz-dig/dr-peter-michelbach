import { useEffect } from "react";
import { HeroAngst } from "@/components/angst/HeroAngst";
import { ConceptAngst } from "@/components/angst/ConceptAngst";
import { TopicsAngst } from "@/components/angst/TopicsAngst";
import { VoiceAngst } from "@/components/angst/VoiceAngst";
import { ProcessAngst } from "@/components/angst/ProcessAngst";
import { FaqAngst } from "@/components/angst/FaqAngst";
import { Marquee } from "@/components/Marquee";
import { Costs } from "@/components/Costs";
import { Contact } from "@/components/Contact";

export default function AngstpatientenPage() {
    useEffect(() => {
        document.title = "Angstpatienten Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <HeroAngst />
            <Marquee />
            <ConceptAngst />
            <TopicsAngst />
            <VoiceAngst />
            <ProcessAngst />
            <Costs />
            <FaqAngst />
            <Contact />
        </>
    );
}
