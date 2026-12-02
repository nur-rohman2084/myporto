import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContourBackground } from "@/components/motion/ContourBackground";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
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
    <SmoothScrollProvider>
      <div className="aurora-canvas relative isolate min-h-screen overflow-x-clip">
        {/* Subtle Daylight Ambient Light (Zero Purple Haze) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
        >
          <div
            className="absolute -top-28 right-[-4%] h-[460px] w-[460px] rounded-full blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, rgba(186, 230, 253, 0.26) 0%, rgba(219, 234, 254, 0.16) 55%, transparent 100%)",
            }}
          />
          <div
            className="absolute top-[34%] -left-28 h-[420px] w-[420px] rounded-full blur-[115px]"
            style={{
              background:
                "radial-gradient(circle, rgba(224, 242, 254, 0.24) 0%, rgba(241, 245, 249, 0.14) 55%, transparent 100%)",
            }}
          />
        </div>

        {/* Global Mathematical Contour / Isoline Layer (GPU-Composited Scroll Drift) */}
        <ContourBackground />

        {/* 1. Sticky Floating Capsule Navbar (ID | EN Switcher) */}
        <Navbar profile={data.profile} />

        {/* Main Content (No z-10 trap so portals/modals always layer above sticky Navbar) */}
        <main className="relative">
          {/* 2. Split Hero (7:5 + Portrait + Verified Metric Cards) */}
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
        <div className="relative">
          <Footer profile={data.profile} />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
