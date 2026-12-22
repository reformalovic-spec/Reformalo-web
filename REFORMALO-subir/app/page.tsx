import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Challenges } from "@/components/sections/Challenges";
import { Marquee } from "@/components/ui/Marquee";
import { closing } from "@/content/home";
import { Services } from "@/components/sections/Services";
import { AiDemo } from "@/components/sections/AiDemo";
import { Process } from "@/components/sections/Process";
import { Plans } from "@/components/sections/Plans";
import { Faq } from "@/components/sections/Faq";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: {
    absolute: "Reformalo Vic: agencia de soluciones digitales en Vic y Osona",
  },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Manifesto />
      <Challenges />
      <AiDemo />
      <Process />
      <Plans />
      <Faq />
      <Marquee ghost items={closing} />
      <ContactSection />
    </>
  );
}
