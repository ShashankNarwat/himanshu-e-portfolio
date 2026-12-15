import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import { HIMANSHU_ML_METRICS } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects — Himanshu Narwat",
  description:
    "Explore Himanshu Narwat's Random Forest Machine Learning project, hackathon participation, and core Computer Science coursework.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Selected Work"
          title="Projects"
          description="Highlighting my individual machine learning work first, followed by campus hackathons, project expos, and core CSE coursework."
        />

        <div className="mx-auto max-w-6xl space-y-8 px-5 py-14 sm:px-8 sm:py-16">
          {/* Primary Asymmetric Feature Card -> Dedicated ML Page */}
          <article className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 shadow-[0_10px_28px_rgba(64,53,47,0.05)] sm:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-3 py-1 text-xs font-semibold text-[#FFFCF7]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Primary Project · Individual ML Ownership</span>
                </div>

                <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#40352F]">
                  Used Car Price Prediction — Random Forest Regressor
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#88796D]">
                  Built inside the CSH217C Machine Learning Bake-Off on 6,926 unique CarDekho vehicle listings. My notebook (<code className="font-mono-code text-[#40352F]">03_Himanshu_Random_Forest.ipynb</code>) handled Decision Tree overfitting checks, a readable Depth-3 rule tree, 8 manual CV trials, OOB convergence, and achieved the highest INR accuracy (<strong className="text-[#40352F]">Test R² = 0.9244</strong>).
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {HIMANSHU_ML_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] p-3"
                    >
                      <p className="text-[11px] text-[#88796D]">{m.label}</p>
                      <p className="mt-0.5 font-editorial text-lg font-semibold text-[#40352F]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <Link
                    href="/projects/used-car-price-prediction"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-6 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#AD7458]"
                  >
                    <span>Open Full ML Project Page (Code &amp; Diagrams)</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Link
                  href="/projects/used-car-price-prediction"
                  className="block overflow-hidden rounded-2xl border border-[#DED3C5] bg-white p-3 transition-shadow hover:shadow-md"
                >
                  <img
                    src="/images/project/himanshu_trials_oob.png"
                    alt="Himanshu Random Forest 8 trials and OOB curve"
                    className="w-full object-contain"
                  />
                  <p className="mt-2 px-1 text-xs text-[#88796D]">
                    8 Manual Trials &amp; Out-of-Bag Curve (click to open full walkthrough)
                  </p>
                </Link>
              </div>
            </div>
          </article>

          {/* Secondary Asymmetrical Cards */}
          <div className="grid gap-6 md:grid-cols-12">
            <article className="flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/70 p-6 md:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                  <Layers className="h-4 w-4" />
                  <span>Hackathon &amp; Tech Expo</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#40352F]">
                  HACKMoR 2026 &amp; CREOVATE 2K25 Project Expo
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#88796D]">
                  Participated in the 36-hour National Level Hackathon (HACKMoR 2026, Feb 19–20, 2026) and showcased programming and problem-solving work in the Project Expo during CREOVATE 2K25 (Nov 6–7, 2025) at Manav Rachna University.
                </p>
              </div>
              <div className="mt-5 border-t border-[#DED3C5] pt-4">
                <Link
                  href="/certificates"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C58E72] hover:underline"
                >
                  <span>View Verified Certificates</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 md:col-span-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                  Academic Coursework
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#40352F]">
                  B.Tech CSE Foundations
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#88796D]">
                  Hands-on coursework across Machine Learning, Artificial Intelligence, Database Management Systems, OOPS Using Java, and Discrete Maths.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {["Java OOPS", "DBMS", "AI", "Machine Learning"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#DED3C5] bg-[#F7F2E9] px-2.5 py-1 text-[11px] font-medium text-[#40352F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
