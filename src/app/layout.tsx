import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mohamad Nur Rohman — Analytical Leader & Data Storyteller",
    template: "%s | Mohamad Nur Rohman",
  },
  description:
    "Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership. Bilingual Portfolio & Analytical Case Studies of Mohamad Nur Rohman (Mathematics, Universitas Sebelas Maret).",
  keywords: [
    "Mohamad Nur Rohman",
    "Data Analyst",
    "Business Intelligence",
    "Mathematical Modeling",
    "Universitas Sebelas Maret",
    "Google Student Ambassador",
    "Novo Club",
    "Power BI",
    "Python",
    "Data Storytelling",
  ],
  authors: [{ name: "Mohamad Nur Rohman" }],
  openGraph: {
    title: "Mohamad Nur Rohman — Analytical Leader & Data Storyteller",
    description:
      "Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata.",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] selection:bg-indigo-500/15 selection:text-indigo-900">
        <LanguageProvider defaultLanguage="en">{children}</LanguageProvider>
      </body>
    </html>
  );
}
