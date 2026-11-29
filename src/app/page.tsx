import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { GitHubLabSection } from "@/components/sections/GitHubLabSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeadershipVoiceSection } from "@/components/sections/LeadershipVoiceSection";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { getPortfolioData } from "@/lib/sheets";

// 30-Minute Incremental Static Regeneration (ARCHITECTURE.md Section 3.3)
export const revalidate = 1800;

export default async function PublicPortfolioPage() {
  const data = await getPortfolioData();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)]">
      {/* Ambient Soft Mesh Glows (DESIGN.md Section 2A — Pure CSS, Zero Clutter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[#E0E7FF] opacity-60 blur-[100px]" />
        <div className="absolute top-[34%] -left-24 h-[380px] w-[380px] rounded-full bg-[#E0F2FE] opacity-45 blur-[96px]" />
        <div className="absolute top-[62%] right-[8%] h-[460px] w-[460px] rounded-full bg-[#EDE9FE] opacity-50 blur-[120px]" />
      </div>

      {/* 1. Sticky Floating Capsule Navbar (ID | EN Switcher) */}
      <Navbar profile={data.profile} />

      {/* Main Content */}
      <main>
        {/* 2. Split Hero (7:5 + Portrait + Floating Sparkline Card) */}
        <HeroSection profile={data.profile} />

        {/* 3. About & Quick Metrics Strip */}
        <AboutSection profile={data.profile} />

        {/* 4. The 4 Core Capability Pillars + Tools Strip */}
        <PillarsSection skills={data.skills} />

        {/* 5. Selected Case Studies & 4-Part HR Detail Modal */}
        <CaseStudiesSection caseStudies={data.caseStudies} />

        {/* 6. 4-Step Analytical & Collaborative Process (01-04) */}
        <ProcessSection />

        {/* 7. Leadership Track Record, Stories/Publications & Verified Certifications */}
        <LeadershipVoiceSection
          experiences={data.experiences}
          publications={data.publications}
          certifications={data.certifications}
        />

        {/* 8. Open Code & Data Lab (GitHub API Auto-Sync) */}
        <GitHubLabSection
          repos={data.githubRepos}
          githubUrl={data.profile.github_url}
        />
      </main>

      {/* 9. Clean Contact Footer + Discreet Lock Icon to /cv-studio */}
      <Footer profile={data.profile} />
    </div>
  );
}
