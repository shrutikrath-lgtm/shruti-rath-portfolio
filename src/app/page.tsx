import { GenerativeBackground } from "@/components/GenerativeBackground";
import { IntroProvider } from "@/components/IntroContext";
import { IntroCurtain } from "@/components/IntroCurtain";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { WorksSection } from "@/components/WorksSection";
import { CapabilitiesAndToolsSection } from "@/components/CapabilitiesAndToolsSection";
import { ContactSection, Footer } from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <IntroProvider>
      <div className="relative min-h-screen">
        <GenerativeBackground />
        <div className="relative z-10">
          <IntroCurtain />
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <WorksSection />
            <CapabilitiesAndToolsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </IntroProvider>
  );
}
