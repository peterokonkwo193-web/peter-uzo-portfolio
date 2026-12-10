import { AboutSection } from "@/components/AboutSection";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ContactSection } from "@/components/ContactSection";
import { CtaSection } from "@/components/CtaSection";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { Preloader } from "@/components/Preloader";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0D] text-[#FFFFFF]">
      <Preloader />
      <ScrollProgress />
      <AmbientBackground />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <SkillsSection />
        <ProcessSection />
        <WhyChooseSection />
        <CtaSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
