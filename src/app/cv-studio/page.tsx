import type { Metadata } from "next";
import { CvStudioWorkspace } from "@/components/cv/CvStudioWorkspace";

export const metadata: Metadata = {
  title: "Private Auto-CV ATS Studio",
  description: "PIN-protected 1-page A4 ATS CV generator for Mohamad Nur Rohman.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function CvStudioPage() {
  return (
    <div className="aurora-canvas relative isolate min-h-screen overflow-x-clip print:min-h-0 print:bg-white">
      {/* Ambient Aurora Orbs (Screen Only — Completely Stripped on Print) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
      >
        <div className="absolute -top-24 right-[-4%] h-[440px] w-[440px] rounded-full bg-gradient-to-br from-indigo-400/30 via-violet-400/25 to-sky-300/20 blur-[105px]" />
        <div className="absolute bottom-[-8%] left-[-6%] h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-sky-400/25 via-cyan-300/20 to-indigo-300/20 blur-[105px]" />
      </div>

      <main className="relative z-10">
        <CvStudioWorkspace />
      </main>
    </div>
  );
}
