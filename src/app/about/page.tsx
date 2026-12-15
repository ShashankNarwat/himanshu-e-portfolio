import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About, Education & Skills — Himanshu Narwat",
  description:
    "Background, verified schooling at SRS International School, B.Tech CSE studies at Manav Rachna University, and technical skills of Himanshu Narwat.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Profile & Background"
          title="About, Education & Skills"
          description="Who I am, where I have studied, and the technical tools I have practiced across my machine learning project and B.Tech CSE coursework."
        />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
      </main>
      <Footer />
    </div>
  );
}
