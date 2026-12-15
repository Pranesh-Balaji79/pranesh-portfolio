import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { AchievementsSection } from "@/components/portfolio/AchievementsSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { EducationSection } from "@/components/portfolio/EducationSection";
import { Footer } from "@/components/portfolio/Footer";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { MarqueeSection } from "@/components/portfolio/MarqueeSection";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { CursorGlow, ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { SkillsSection } from "@/components/portfolio/SkillsSection";

const title = "Pranesh Balaji — AI & Data Science Developer";
const description =
  "Building intelligent solutions. Engineering tomorrow. Portfolio of Pranesh Balaji — AI and Data Science undergraduate, creator of RescueVoice, AgriFlow and SchemeConnect.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip bg-background font-sans text-foreground">
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main>
          <HeroSection />
          <MarqueeSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
