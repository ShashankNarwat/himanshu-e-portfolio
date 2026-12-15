import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import MlCaseStudyView from "@/components/MlCaseStudyView";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Used Car Price Prediction (Random Forest) — Himanshu Narwat",
  description:
    "Himanshu Narwat's individual Machine Learning contribution: Decision Tree pruning, 8 manual Random Forest CV trials, OOB validation, and top resale price drivers.",
};

export default function MlProjectPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Machine Learning Case Study · CSH217C"
          title="Used Car Price Prediction — My Random Forest Work"
          description="A step-by-step look at my individual contribution in 03_Himanshu_Random_Forest.ipynb: fixing single-tree overfitting, testing 8 Random Forest configurations, validating with Out-of-Bag scores, and ranking the top resale price drivers."
          backHref="/projects"
          backLabel="All Projects"
        />
        <MlCaseStudyView />
      </main>
      <Footer />
    </div>
  );
}
