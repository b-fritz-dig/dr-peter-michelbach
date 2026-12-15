import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Explainer } from "@/components/Explainer";
import { Situations } from "@/components/Situations";
import { Planning } from "@/components/Planning";
import { BoneGraft } from "@/components/BoneGraft";
import { DigitalTech } from "@/components/DigitalTech";
import { Timeline } from "@/components/Timeline";
import { Costs } from "@/components/Costs";
import { Faq } from "@/components/Faq";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function ImplantatePage() {
    useEffect(() => {
        document.title = "Zahnimplantate Großbettlingen | Dr. Michelbach & Team";
    }, []);

    return (
        <>
            <Hero />
            <Marquee />
            <Explainer />
            <Situations />
            <Planning />
            <BoneGraft />
            <DigitalTech />
            <Timeline />
            <Costs />
            <Faq />
            <Testimonials />
            <Contact />
        </>
    );
}
