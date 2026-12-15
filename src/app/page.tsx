import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EDUCATION, HIMANSHU_ML_METRICS, PROFILE } from "@/data/portfolioData";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />

      <main>
        {/* Editorial Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-3.5 py-1.5 text-xs font-medium text-[#40352F]">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#C58E72]" />
                <span>{PROFILE.degree} · {PROFILE.university}</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#40352F] sm:text-5xl lg:text-6xl">
                {PROFILE.headline}
              </h1>

              <p className="mt-4 text-base font-medium tracking-wide text-[#C58E72] sm:text-lg">
                {PROFILE.subtitle}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#88796D] sm:text-[17px]">
                {PROFILE.heroIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects/used-car-price-prediction"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-6 py-3 text-sm font-semibold text-[#FFFCF7] shadow-sm transition-colors hover:bg-[#AD7458]"
                >
                  <span>View My ML Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-6 py-3 text-sm font-semibold text-[#40352F] transition-colors hover:bg-[#EDE3D5]"
                >
                  <Mail className="h-4 w-4 text-[#C58E72]" />
                  <span>Contact Me</span>
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="absolute -bottom-2 -right-2 h-full w-full rounded-3xl border border-[#DED3C5] bg-[#EDE3D5] sm:-bottom-3 sm:-right-3" />
                <div className="relative overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-3 shadow-[0_12px_36px_rgba(64,53,47,0.06)]">
                  <div className="overflow-hidden rounded-2xl bg-[#EDE3D5]">
                    <img
                      src={PROFILE.photo}
                      alt={`${PROFILE.name} portrait`}
                      className="aspect-square w-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]/75 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFCF7] text-[#C58E72]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#88796D]">
                          Location
                        </p>
                        <p className="text-sm font-semibold text-[#40352F]">
                          {PROFILE.location}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-3 py-1 text-xs font-medium text-[#88796D]">
                      {PROFILE.semester}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 h-px w-full bg-[#DED3C5]" />
        </section>

        {/* Featured Individual ML Work Preview */}
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 shadow-[0_10px_30px_rgba(64,53,47,0.04)] sm:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE3D5] px-3 py-1 text-xs font-semibold text-[#40352F]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C58E72]" />
                  <span>01 · Featured Individual ML Contribution</span>
                </div>

                <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#40352F] sm:text-3xl">
                  Used Car Price Prediction — Random Forest
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#88796D]">
                  My dedicated Machine Learning case study from <code className="font-mono-code text-[#40352F]">03_Himanshu_Random_Forest.ipynb</code>. Open the full ML page to step through my overfitting fix, 8 manual trials, Out-of-Bag validation curve, short Python extracts, and actual diagrams.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {HIMANSHU_ML_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-3.5 py-3"
                    >
                      <p className="text-[11px] font-medium text-[#88796D]">{m.label}</p>
                      <p className="mt-0.5 font-editorial text-xl font-semibold text-[#40352F]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/projects/used-car-price-prediction"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-5 py-2.5 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#AD7458]"
                  >
                    <span>Open Full ML Walkthrough</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DED3C5] bg-[#F7F2E9] px-5 py-2.5 text-sm font-semibold text-[#40352F] hover:bg-[#EDE3D5]"
                  >
                    <span>All Projects</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Link
                  href="/projects/used-car-price-prediction"
                  className="block overflow-hidden rounded-2xl border border-[#DED3C5] bg-white p-3 transition-shadow hover:shadow-md"
                >
                  <img
                    src="/images/project/himanshu_feature_importance.png"
                    alt="Top 10 price drivers from Himanshu Random Forest"
                    className="w-full object-contain"
                  />
                  <p className="mt-2 px-1 text-xs text-[#88796D]">
                    Click to explore all 3 steps, code blocks, and diagrams on the dedicated ML Project page →
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Page Directory (Asymmetrical Chapters) */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
                Portfolio Pages
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#40352F]">
                Explore Each Section
              </h2>
            </div>
            <p className="text-sm text-[#88796D]">
              Organized into dedicated pages for fast, focused reading.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            {/* About, Education & Skills */}
            <Link
              href="/about"
              className="group flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C58E72] md:col-span-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                    <BookOpen className="h-4 w-4" />
                    <span>02 · About, Education &amp; Skills</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#88796D] transition-transform group-hover:translate-x-1 group-hover:text-[#C58E72]" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#40352F]">
                  Academic Background &amp; Technical Skills
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#88796D]">
                  Read about my path from {EDUCATION.school.institution} (Class 10: 80%, Class 12: 75%) to B.Tech CSE at {EDUCATION.university.institution}, along with horizontal skill bars grounded in real code and coursework.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Class 10: 80%", "Class 12: 75%", "B.Tech CSE", "Python & Scikit-Learn"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#DED3C5] bg-[#F7F2E9] px-3 py-1 text-xs font-medium text-[#40352F]"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </Link>

            {/* Certificates */}
            <Link
              href="/certificates"
              className="group flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/70 p-6 transition-all hover:-translate-y-0.5 hover:border-[#C58E72] md:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                    <Award className="h-4 w-4" />
                    <span>03 · Credentials</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#88796D] transition-transform group-hover:translate-x-1 group-hover:text-[#C58E72]" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#40352F]">
                  Certificates &amp; Achievements
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#88796D]">
                  Inspect verified certificates from HACKMoR 2026 (36-hour hackathon), CREOVATE 2K25 Project Expo, Aditya Birla Capital, and Loria Foundation volunteering.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-[#C58E72]">
                4 Verified Certificates →
              </span>
            </Link>

            {/* Journey */}
            <Link
              href="/journey"
              className="group flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/60 p-6 transition-all hover:-translate-y-0.5 hover:border-[#C58E72] md:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                    <Compass className="h-4 w-4" />
                    <span>04 · Timeline</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#88796D] transition-transform group-hover:translate-x-1 group-hover:text-[#C58E72]" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#40352F]">
                  My Journey
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#88796D]">
                  Follow a location-marker timeline across school, university coursework, campus events, and ML experimentation.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-[#C58E72]">
                View 7 Verified Milestones →
              </span>
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className="group flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C58E72] md:col-span-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C58E72]">
                    <Mail className="h-4 w-4" />
                    <span>05 · Connect</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#88796D] transition-transform group-hover:translate-x-1 group-hover:text-[#C58E72]" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#40352F]">
                  Contact &amp; LinkedIn
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#88796D]">
                  Connect directly via my verified LinkedIn profile or send a message from the dedicated Contact page.
                </p>
              </div>
              <span className="mt-5 text-xs font-semibold text-[#40352F]">
                Faridabad, India · LinkedIn Ready →
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
