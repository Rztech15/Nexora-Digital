import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServiceBento } from "@/components/services/ServiceBento";
import { FeaturedWork } from "@/components/portfolio/FeaturedWork";
import { LiveWork } from "@/components/portfolio/LiveWork";
import { Why } from "@/components/sections/Why";
import { Process } from "@/components/sections/Process";
import { PricingCards } from "@/components/sections/PricingCards";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: { absolute: "Nexora Digital — Ideas into Digital Experiences" },
  description: "Web development, UI/UX design, AI solutions and branding for ambitious businesses.",
};

export default function Home() {
  return (<><Hero /><ServiceBento /><FeaturedWork /><LiveWork /><Why /><Process /><PricingCards /><Faq /><FinalCta /></>);
}
