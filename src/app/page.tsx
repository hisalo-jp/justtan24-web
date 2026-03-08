import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PersonaSection } from "@/components/sections/PersonaSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { MachineSection } from "@/components/sections/MachineSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ShopsSection } from "@/components/sections/ShopsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RepresentativeSection } from "@/components/sections/RepresentativeSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PersonaSection />
      <ReasonsSection />
      <MachineSection />
      <ComparisonSection />
      <PricingSection />
      <StepsSection />
      <TestimonialsSection />
      <ShopsSection />
      <FAQSection />
      <RepresentativeSection />
      <CTASection />
    </>
  );
}
