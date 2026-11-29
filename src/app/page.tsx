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
    <div className="aurora-canvas relative isolate min-h-screen overflow-x-clip">
      {/* Luminous Aurora Ambient Orbs (Visible Layer z-0 inside isolate context) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
      >
        <div className="absolute -top-28 right-[-4%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-indigo-400/30 via-violet-400/25 to-sky-300/20 blur-[110px]" />
        <div className="absolute top-[28%] -left-28 h-[440px] w-[440px] rounded-full bg-gradient-to-tr from-sky-400/25 via-cyan-300/20 to-indigo-300/20 blur-[105px]" />
        <div className="absolute top-[58%] right-[4%] h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-violet-400/25 via-indigo-300/20 to-fuchsia-300/15 blur-[120px]" />
      </div>

      {/* 1. Sticky Floating Capsule Navbar (ID | EN Switcher) */}
      <Navbar profile={data.profile} />

      {/* Main Content */}
      <main className="relative z-10">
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
      <div className="relative z-10">
        <Footer profile={data.profile} />
      </div>
    </div>
  );
}
