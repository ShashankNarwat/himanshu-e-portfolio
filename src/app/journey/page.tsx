import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import JourneySection from "@/components/JourneySection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "My Journey — Himanshu Narwat",
  description:
    "Location-based timeline of Himanshu Narwat's education, hackathons, volunteering, and machine learning work.",
};

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Location Timeline"
          title="My Journey"
          description="Tracing each verified step from SRS International School to Manav Rachna University, Faridabad, campus events, volunteering, and applied ML."
        />
        <JourneySection />
      </main>
      <Footer />
    </div>
  );
}
