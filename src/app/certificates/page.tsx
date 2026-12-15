import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import CertificatesSection from "@/components/CertificatesSection";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Certificates & Achievements — Himanshu Narwat",
  description:
    "Verified certificates from HACKMoR 2026, CREOVATE 2K25 Project Expo, Aditya Birla Capital, and Loria Pragatisheel Foundation.",
};

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Verified Documents"
          title="Certificates & Achievements"
          description="Authentic certificates from national hackathons, campus project expos, investor awareness workshops, and community volunteering."
        />
        <CertificatesSection />
        <AchievementsSection />
      </main>
      <Footer />
    </div>
  );
}
