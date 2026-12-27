import { HomeMotionScope } from "@/components/ui/MotionProvider";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ExplorationSection } from "@/components/sections/ExplorationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <HomeMotionScope>
      <HeroSection />
      <AboutSection />
      <SelectedWorksSection />
      <ExpertiseSection />
      <ExperienceSection />
      <ExplorationSection />
      <CertificationsSection />
      <ContactSection />
    </HomeMotionScope>
  );
}
