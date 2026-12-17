import { AboutSection } from "@/components/AboutSection";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ContactSection } from "@/components/ContactSection";
import { CtaSection } from "@/components/CtaSection";
import { CustomCursor } from "@/components/CustomCursor";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JsonLd } from "@/components/JsonLd";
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
import {
  BRAND_NAME,
  EMAIL,
  FAQS,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PERSON_FULL_NAME,
  PERSON_NAME,
  SITE_URL,
} from "@/data/portfolio";

export default function HomePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: BRAND_NAME,
      url: SITE_URL,
      description:
        "Portfolio of Peter Uzo (Peter Okonkwo), AI Web Developer building business websites, SaaS MVPs, and AI powered web applications.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: PERSON_NAME,
      alternateName: PERSON_FULL_NAME,
      jobTitle: "AI Web Developer & UI/UX Designer",
      url: SITE_URL,
      email: EMAIL,
      image: `${SITE_URL}/assets/peter-avatar.jpg`,
      sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
      worksFor: {
        "@type": "Organization",
        name: BRAND_NAME,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${BRAND_NAME} by ${PERSON_NAME}`,
      url: SITE_URL,
      email: EMAIL,
      serviceType: [
        "AI Web Application Development",
        "Business Website Development",
        "Real Estate Website Development",
        "Construction Website Development",
        "Home Services Website Development",
        "SaaS MVP Development",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0A0D] text-[#FFFFFF]">
      <JsonLd data={structuredData} />
      <Preloader />
      <ScrollProgress />
      <AmbientBackground />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <MarqueeSection />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <SkillsSection />
        <ProcessSection />
        <TestimonialsSection />
        <WhyChooseSection />
        <FaqSection />
        <CtaSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
