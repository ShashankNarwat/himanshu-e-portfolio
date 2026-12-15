"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  Expand,
  FileSpreadsheet,
  FileText,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  X,
} from "lucide-react";
import {
  HIMANSHU_FULL_STEPS,
  HIMANSHU_ML_METRICS,
  PREPROCESSING_STEPS,
  PROJECT_DOWNLOADS,
  RF_FEATURE_IMPORTANCES,
  RF_TRIALS,
  RfTrial,
  SEGMENT_ERROR_ROWS,
  SHARED_FIGURES,
  SHARED_PREPROCESSING_CODE,
  TEAM_LEADERBOARD,
} from "@/data/portfolioData";

interface ZoomedImage {
  src: string;
  alt: string;
  caption: string;
}

const PHASE_LINKS = [
  { id: "phase-1", label: "Phase 1 · My Role" },
  { id: "phase-2", label: "Phase 2 · My 5 Steps & Code" },
  { id: "phase-3", label: "Phase 3 · 8 Trials & Drivers" },
  { id: "phase-4", label: "Phase 4 · Budget vs Luxury" },
  { id: "phase-5", label: "Phase 5 · Shared EDA & Leaderboard" },
  { id: "phase-6", label: "Phase 6 · Project Downloads" },
];

export default function MlCaseStudyView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTrial, setSelectedTrial] = useState<RfTrial>(
    RF_TRIALS.find((t) => t.isSelected) ?? RF_TRIALS[4]
  );
  const [zoomed, setZoomed] = useState<ZoomedImage | null>(null);

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-10 sm:px-8 sm:py-14">
      {/* Top KPI Cards + Quick Download Buttons */}
      <section aria-label="Project Summary and Quick Downloads" className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIMANSHU_ML_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 shadow-[0_6px_18px_rgba(64,53,47,0.03)]"
            >
              <p className="text-xs font-medium text-[#88796D]">{m.label}</p>
              <p className="mt-1.5 font-editorial text-3xl font-semibold text-[#C58E72]">
                {m.value}
              </p>
              <p className="mt-1 text-xs text-[#88796D]">{m.note}</p>
            </div>
          ))}
        </div>

        {/* Quick Action Download Strip */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/downloads/03_Himanshu_Random_Forest.ipynb"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-5 py-2.5 text-xs font-semibold text-[#FFFCF7] shadow-xs transition-colors hover:bg-[#AD7458]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>My Notebook (.ipynb)</span>
          </a>
          <a
            href="/downloads/Project_Report.docx"
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-5 py-2.5 text-xs font-semibold text-[#40352F] transition-colors hover:bg-[#EDE3D5]"
          >
            <FileText className="h-3.5 w-3.5 text-[#C58E72]" />
            <span>Project Report (.docx)</span>
          </a>
          <a
            href="/downloads/Poster_Used_Car_A3.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-5 py-2.5 text-xs font-semibold text-[#40352F] transition-colors hover:bg-[#DED3C5]"
          >
            <Award className="h-3.5 w-3.5 text-[#C58E72]" />
            <span>A3 Poster (.pdf)</span>
          </a>
          <a
            href="/downloads/Bakeoff_Used_Car_Prediction.xlsx"
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-5 py-2.5 text-xs font-semibold text-[#40352F] transition-colors hover:bg-[#EDE3D5]"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#C58E72]" />
            <span>Excel Tuning Log (.xlsx)</span>
          </a>
        </div>

        {/* Phase Quick-Jump Bar */}
        <nav
          aria-label="ML Case Study Phases"
          className="flex flex-wrap gap-2 rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]/60 p-3"
        >
          {PHASE_LINKS.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-3.5 py-1.5 text-xs font-medium text-[#40352F] transition-colors hover:border-[#C58E72] hover:text-[#C58E72]"
            >
              {p.label}
            </a>
          ))}
        </nav>
      </section>

      {/* PHASE 1: Himanshu's Role & Plain-Language Overview */}
      <section
        id="phase-1"
        className="scroll-mt-24 rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 shadow-[0_8px_24px_rgba(64,53,47,0.04)] sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-3.5 py-1 text-xs font-semibold text-[#FFFCF7]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Phase 1 · Himanshu&apos;s Ownership First</span>
          </span>
          <span className="font-mono-code text-xs text-[#88796D]">
            Roll No: 2K25CSUN01099 · Notebook 03
          </span>
        </div>

        <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#40352F] sm:text-3xl">
          Why I Built a Random Forest for Used Car Pricing
        </h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 text-[15px] leading-relaxed text-[#88796D] lg:col-span-7">
            <p>
              Buying or selling a second-hand car in India often feels confusing because two similar-looking cars can carry very different asking prices. In this Machine Learning project (<strong className="text-[#40352F]">Course CSH217C at Manav Rachna University</strong>), our three-student team predicted fair market resale prices (in INR) across <strong className="text-[#40352F]">6,926 unique CarDekho listings</strong>.
            </p>
            <p>
              <strong className="text-[#40352F]">My personal responsibility was the entire tree-based track:</strong> starting with a single Decision Tree, proving why an unrestricted tree memorizes data, creating a readable 3-level decision flowchart, tuning 8 manual Random Forest experiments, checking Out-of-Bag stability, and ranking the top 10 car price drivers.
            </p>
            <p>
              Car prices do not move in one straight line — a 2-year-old 170+ bhp SUV drops differently in value than a 10-year-old 74 bhp hatchback. Because Decision Trees and Random Forests split cars into natural rule groups, my final <strong className="text-[#40352F]">200-tree Random Forest (RF_05)</strong> won <strong className="text-[#40352F]">Rank #1</strong> on the untouched 1,386-car test set with <strong className="text-[#40352F]">Test R² = 0.9244</strong>.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]/65 p-5 lg:col-span-5">
            <h3 className="font-editorial text-lg font-semibold text-[#40352F]">
              Quick Viva / Presentation Summary (My Part)
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[#40352F]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C58E72]" />
                <span>
                  <strong>Target Scaling:</strong> Modeled <code className="font-mono-code">log1p(selling_price)</code> and inverted with <code className="font-mono-code">expm1()</code> so budget cars stay accurate.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C58E72]" />
                <span>
                  <strong>Overfitting Proof:</strong> Unpruned single tree hit <code className="font-mono-code">Train R² 0.9994</code> vs <code className="font-mono-code">CV R² 0.7928</code>; pruning lifted CV to <code className="font-mono-code">0.8413</code>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C58E72]" />
                <span>
                  <strong>Winning Forest (RF_05):</strong> <code className="font-mono-code">n_estimators=200, max_depth=14, min_samples_leaf=2</code> → <strong className="text-[#C58E72]">Test R² 0.9244</strong>, MAE <strong className="text-[#C58E72]">Rs 72,207</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C58E72]" />
                <span>
                  <strong>Top 2 Drivers:</strong> <code className="font-mono-code">car_age (50.7%)</code> + <code className="font-mono-code">max_power (33.2%)</code> = 83.9% of pricing splits.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PHASE 2: All 5 Steps of Himanshu's Notebook (Full Proper Steps + Code + Diagrams) */}
      <section id="phase-2" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
              Phase 2 · Step-by-Step Implementation
            </span>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#40352F]">
              My 5-Step Random Forest Workflow (Code &amp; Diagrams)
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#88796D]">
            Every step below comes directly from <code className="font-mono-code text-[#40352F]">03_Himanshu_Random_Forest.ipynb</code>, written in plain English with real code and outputs.
          </p>
        </div>

        <div className="space-y-8">
          {HIMANSHU_FULL_STEPS.map((step) => (
            <motion.article
              key={step.stepNumber}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 shadow-[0_8px_24px_rgba(64,53,47,0.04)] sm:p-8"
            >
              {/* Step Header */}
              <div className="flex flex-wrap items-center gap-2.5 border-b border-[#DED3C5] pb-4">
                <span className="rounded-full bg-[#C58E72] px-3.5 py-1 text-xs font-semibold text-[#FFFCF7]">
                  {step.stepNumber}
                </span>
                <span className="rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-3 py-1 text-xs font-semibold text-[#40352F]">
                  {step.phaseLabel}
                </span>
                <h3 className="font-editorial text-xl font-semibold text-[#40352F] sm:text-2xl">
                  {step.title}
                </h3>
              </div>

              <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-start">
                {/* Left: Plain-English + Why It Matters + Verified Output */}
                <div className={step.image ? "min-w-0 space-y-4 lg:col-span-6" : "min-w-0 space-y-4 lg:col-span-5"}>
                  <div className="rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C58E72]">
                      Easy Explanation
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#40352F]">
                      {step.plainEnglish}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]/55 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#88796D]">
                      Why This Step Matters
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#40352F]">
                      {step.whyItMatters}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] p-3.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C58E72]">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>Observed Notebook Output</span>
                    </div>
                    <p className="mt-1.5 font-mono-code text-[11px] leading-relaxed text-[#40352F]">
                      {step.verifiedOutput}
                    </p>
                  </div>
                </div>

                {/* Right: Code Block + Diagram Photo (if this step generates one) */}
                <div className={step.image ? "min-w-0 space-y-5 lg:col-span-6" : "min-w-0 lg:col-span-7"}>
                  <div className="overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#F7F2E9]">
                    <div className="flex items-center justify-between border-b border-[#DED3C5] bg-[#EDE3D5] px-4 py-2.5">
                      <span className="flex items-center gap-2 text-xs font-semibold text-[#40352F]">
                        <Code2 className="h-3.5 w-3.5 text-[#C58E72]" />
                        <span>{step.codeTitle}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(step.stepNumber, step.code)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-2.5 py-1 text-[11px] font-medium text-[#40352F] hover:bg-[#EDE3D5]"
                      >
                        {copiedId === step.stepNumber ? (
                          <>
                            <Check className="h-3 w-3 text-[#C58E72]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-[#88796D]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-relaxed text-[#40352F]">
                      <code>{step.code}</code>
                    </pre>
                  </div>

                  {step.image && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomed({
                          src: step.image!,
                          alt: step.imageAlt || step.title,
                          caption: step.imageCaption || step.title,
                        })
                      }
                      className="group block w-full overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] p-3 text-left transition-shadow hover:shadow-md"
                    >
                      <div className="relative overflow-hidden rounded-xl bg-white">
                        <img
                          src={step.image}
                          alt={step.imageAlt}
                          className="w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#DED3C5] bg-[#FFFCF7]/95 px-2.5 py-1 text-[11px] font-medium text-[#40352F]">
                          <Expand className="h-3 w-3 text-[#C58E72]" />
                          <span>Zoom Diagram</span>
                        </span>
                      </div>
                      <p className="mt-2.5 px-1 text-xs leading-relaxed text-[#88796D]">
                        {step.imageCaption}
                      </p>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PHASE 3: 8 Manual Trials Interactive Explorer + Full Table + Top 10 Drivers */}
      <section id="phase-3" className="scroll-mt-24 space-y-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Trial Explorer + Full Table */}
          <div className="min-w-0 rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 sm:p-7 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
              Phase 3 · Hyperparameter Tuning
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#40352F]">
              My 8 Manual Random Forest Trials (RF_01–RF_08)
            </h2>
            <p className="mt-1.5 text-sm text-[#88796D]">
              Click any run below to inspect its settings, or review the complete verified log from <code className="font-mono-code">himanshu_trials.csv</code>.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {RF_TRIALS.map((trial) => {
                const isActive = selectedTrial.id === trial.id;
                return (
                  <button
                    key={trial.id}
                    type="button"
                    onClick={() => setSelectedTrial(trial)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono-code text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#C58E72] bg-[#C58E72] text-[#FFFCF7]"
                        : trial.isSelected
                        ? "border-[#C58E72] bg-[#EDE3D5] text-[#40352F]"
                        : "border-[#DED3C5] bg-[#F7F2E9] text-[#40352F] hover:bg-[#EDE3D5]"
                    }`}
                  >
                    {trial.id}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-lg font-semibold text-[#40352F]">
                    {selectedTrial.id}
                  </span>
                  {selectedTrial.isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C58E72] px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFCF7]">
                      <CheckCircle2 className="h-3 w-3" />
                      Selected Model
                    </span>
                  )}
                </div>
                <span className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-3 py-0.5 text-xs font-medium text-[#88796D]">
                  {selectedTrial.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[11px] text-[#88796D]">Trees</p>
                  <p className="font-mono-code text-base font-semibold text-[#40352F]">
                    {selectedTrial.trees}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[11px] text-[#88796D]">Max Depth</p>
                  <p className="font-mono-code text-base font-semibold text-[#40352F]">
                    {selectedTrial.depth}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[11px] text-[#88796D]">5-Fold CV R²</p>
                  <p className="font-mono-code text-base font-semibold text-[#C58E72]">
                    {selectedTrial.cvR2}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[11px] text-[#88796D]">CV MAE</p>
                  <p className="font-mono-code text-base font-semibold text-[#40352F]">
                    {selectedTrial.cvMae}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#40352F]">
                <strong>Explanation:</strong> {selectedTrial.note} (Train R² ={" "}
                <code className="font-mono-code">{selectedTrial.trainR2}</code>, CV Log R² ={" "}
                <code className="font-mono-code">{selectedTrial.cvLogR2}</code>, Min Leaf ={" "}
                <code className="font-mono-code">{selectedTrial.minLeaf}</code>).
              </p>
            </div>
          </div>

          {/* All 10 Feature Importances */}
          <div className="rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/65 p-6 sm:p-7 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
              Top 10 Features
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#40352F]">
              What Drives Used Car Prices
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#88796D]">
              Exact impurity shares from <code className="font-mono-code text-[#40352F]">RF_05</code>: age and horsepower explain 83.9% of decisions.
            </p>

            <div className="mt-4 space-y-2.5">
              {RF_FEATURE_IMPORTANCES.map((item) => (
                <div key={item.feature} className="space-y-1">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-semibold text-[#40352F]">{item.label}</span>
                    <span className="font-mono-code font-semibold text-[#C58E72]">
                      {item.share}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#FFFCF7]">
                    <div
                      className="h-full rounded-full bg-[#C58E72]"
                      style={{ width: `${Math.min(100, Math.max(4, item.share * 1.9))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full 8-Trial Verification Table */}
        <div className="overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7]">
          <div className="border-b border-[#DED3C5] bg-[#EDE3D5]/55 px-6 py-4">
            <h3 className="font-editorial text-lg font-semibold text-[#40352F]">
              Complete 8-Trial Tuning Table (himanshu_trials.csv)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="bg-[#F7F2E9] text-[#40352F]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Trial ID</th>
                  <th className="px-4 py-3 font-semibold">Trees</th>
                  <th className="px-4 py-3 font-semibold">Depth</th>
                  <th className="px-4 py-3 font-semibold">Min Leaf</th>
                  <th className="px-4 py-3 font-semibold">Train R²</th>
                  <th className="px-4 py-3 font-semibold">CV R²</th>
                  <th className="px-4 py-3 font-semibold">CV Log R²</th>
                  <th className="px-4 py-3 font-semibold">CV MAE</th>
                  <th className="px-4 py-3 font-semibold">Insight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED3C5]">
                {RF_TRIALS.map((t) => (
                  <tr
                    key={t.id}
                    className={t.isSelected ? "bg-[#C58E72]/15 font-medium text-[#40352F]" : "text-[#88796D]"}
                  >
                    <td className="px-4 py-3 font-mono-code font-semibold text-[#40352F]">{t.id}</td>
                    <td className="px-4 py-3">{t.trees}</td>
                    <td className="px-4 py-3">{t.depth}</td>
                    <td className="px-4 py-3">{t.minLeaf}</td>
                    <td className="px-4 py-3 font-mono-code">{t.trainR2}</td>
                    <td className="px-4 py-3 font-mono-code font-semibold text-[#40352F]">{t.cvR2}</td>
                    <td className="px-4 py-3 font-mono-code">{t.cvLogR2}</td>
                    <td className="px-4 py-3 font-mono-code">{t.cvMae}</td>
                    <td className="px-4 py-3">{t.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PHASE 4: Budget vs Luxury Segment Reliability */}
      <section
        id="phase-4"
        className="scroll-mt-24 rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 sm:p-8"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          Phase 4 · Real-World Reliability Check
        </span>
        <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#40352F]">
          How Accurate Is My Model on Everyday vs. Luxury Cars?
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[#88796D]">
          Checking overall R² is not enough in production. Splitting the 1,386 test cars into everyday vehicles (&lt; Rs 20L) and rare luxury cars (&ge; Rs 20L) shows where automated quotes are safe and where a human expert should review the trim.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {SEGMENT_ERROR_ROWS.map((seg) => (
            <div
              key={seg.segment}
              className="rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-lg font-semibold text-[#40352F]">
                  {seg.segment}
                </h3>
                <span className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-2.5 py-0.5 text-[11px] font-medium text-[#88796D]">
                  {seg.share}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 text-center sm:grid-cols-3">
                <div className="rounded-xl border border-[#C58E72]/50 bg-[#FFFCF7] p-3">
                  <p className="text-[10px] font-semibold uppercase text-[#C58E72]">
                    Himanshu RF
                  </p>
                  <p className="mt-1 font-mono-code text-sm font-semibold text-[#40352F]">
                    {seg.rfMae}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[10px] font-medium uppercase text-[#88796D]">
                    Himesh Ridge
                  </p>
                  <p className="mt-1 font-mono-code text-sm font-medium text-[#88796D]">
                    {seg.ridgeMae}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DED3C5] bg-[#FFFCF7] p-3">
                  <p className="text-[10px] font-medium uppercase text-[#88796D]">
                    Shashank KNN
                  </p>
                  <p className="mt-1 font-mono-code text-sm font-medium text-[#88796D]">
                    {seg.knnMae}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#40352F]">
                <strong>Takeaway:</strong> {seg.takeaway}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PHASE 5: Shared Preprocessing & Team Model Comparison */}
      <section
        id="phase-5"
        className="scroll-mt-24 space-y-8 rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/55 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Users className="mt-1 h-5 w-5 shrink-0 text-[#C58E72]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
                Phase 5 · Shared Pipeline &amp; Team Comparison
              </span>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#40352F]">
                Shared Cleaning Pipeline &amp; Final Team Leaderboard
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#88796D]">
                Below is the shared data preparation (<code className="font-mono-code text-[#40352F]">00_Team_EDA_and_Preprocessing.ipynb</code>) used by all three members and the final comparison (<code className="font-mono-code text-[#40352F]">04_Team_Model_Comparison.ipynb</code>), clearly crediting each teammate.
              </p>
            </div>
          </div>
        </div>

        {/* Shared Preprocessing Summary + Code */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] lg:col-span-6">
            <div className="border-b border-[#DED3C5] bg-[#F7F2E9] px-4 py-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#40352F]">
                <ShieldCheck className="h-4 w-4 text-[#C58E72]" />
                <span>Shared Leakage-Free Data Cleaning Steps</span>
              </h3>
            </div>
            <div className="divide-y divide-[#DED3C5]">
              {PREPROCESSING_STEPS.map((p) => (
                <div key={p.step} className="px-4 py-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#40352F]">{p.step}</span>
                    <span className="rounded-full bg-[#EDE3D5] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[#40352F]">
                      {p.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-[#88796D]">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#DED3C5] bg-[#F7F2E9] px-4 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#40352F]">
                <Code2 className="h-3.5 w-3.5 text-[#C58E72]" />
                <span>00_Team_EDA_and_Preprocessing.ipynb (Shared Guardrails)</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopy("shared-prep", SHARED_PREPROCESSING_CODE)}
                className="inline-flex items-center gap-1 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-2.5 py-1 text-[11px] font-medium text-[#40352F] hover:bg-[#EDE3D5]"
              >
                {copiedId === "shared-prep" ? (
                  <>
                    <Check className="h-3 w-3 text-[#C58E72]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[#88796D]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-relaxed text-[#40352F]">
              <code>{SHARED_PREPROCESSING_CODE}</code>
            </pre>
          </div>
        </div>

        {/* Consolidated 4-Model Leaderboard */}
        <div className="overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#FFFCF7]">
          <div className="border-b border-[#DED3C5] bg-[#F7F2E9] px-5 py-3.5">
            <h3 className="font-editorial text-lg font-semibold text-[#40352F]">
              Verified Hold-Out Test Leaderboard (N = 1,386 Untouched Cars)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="bg-[#EDE3D5]/60 text-[#40352F]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Rank</th>
                  <th className="px-4 py-3 font-semibold">Model</th>
                  <th className="px-4 py-3 font-semibold">Owner &amp; Role</th>
                  <th className="px-4 py-3 font-semibold">Train R²</th>
                  <th className="px-4 py-3 font-semibold">5-Fold CV R²</th>
                  <th className="px-4 py-3 font-semibold">Test R²</th>
                  <th className="px-4 py-3 font-semibold">Test Log R²</th>
                  <th className="px-4 py-3 font-semibold">Test RMSE</th>
                  <th className="px-4 py-3 font-semibold">Test MAE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED3C5]">
                {TEAM_LEADERBOARD.map((row) => (
                  <tr
                    key={row.model}
                    className={row.highlight ? "bg-[#C58E72]/15 font-medium text-[#40352F]" : "text-[#88796D]"}
                  >
                    <td className="px-4 py-3 font-editorial text-sm font-semibold text-[#40352F]">
                      #{row.rank}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#40352F]">{row.model}</td>
                    <td className="px-4 py-3">
                      <span className="block font-semibold text-[#40352F]">{row.member}</span>
                      <span className="text-[11px] text-[#C58E72]">{row.roleType}</span>
                    </td>
                    <td className="px-4 py-3 font-mono-code">{row.trainR2}</td>
                    <td className="px-4 py-3 font-mono-code">{row.cvR2}</td>
                    <td className="px-4 py-3 font-mono-code font-semibold text-[#40352F]">
                      {row.testR2}
                    </td>
                    <td className="px-4 py-3 font-mono-code">{row.testLogR2}</td>
                    <td className="px-4 py-3 font-mono-code">{row.testRmse}</td>
                    <td className="px-4 py-3 font-mono-code">{row.testMae}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shared EDA & Team Benchmark Figures */}
        <div className="grid gap-4 sm:grid-cols-2">
          {SHARED_FIGURES.map((fig) => (
            <button
              key={fig.src}
              type="button"
              onClick={() =>
                setZoomed({
                  src: fig.src,
                  alt: fig.title,
                  caption: fig.caption,
                })
              }
              className="group rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] p-3 text-left transition-shadow hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-xl bg-white">
                <img src={fig.src} alt={fig.title} className="w-full object-contain" />
                <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#DED3C5] bg-[#FFFCF7]/95 px-2.5 py-1 text-[11px] font-medium text-[#40352F]">
                  <Expand className="h-3 w-3 text-[#C58E72]" />
                  <span>Zoom</span>
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-[#40352F]">{fig.title}</p>
              <p className="mt-0.5 text-[11px] text-[#88796D]">{fig.caption}</p>
            </button>
          ))}
        </div>
      </section>

      {/* PHASE 6: Project Files & Downloads (Real Files from the ZIP) */}
      <section id="phase-6" className="scroll-mt-24 space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
            Phase 6 · Verified Project Files
          </span>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#40352F]">
            Project Files &amp; Downloads
          </h2>
          <p className="mt-1 text-sm text-[#88796D]">
            Download my actual Random Forest notebook, the team report, A3 poster, Excel tuning log, and raw CSV outputs directly from the project archive.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] shadow-[0_8px_24px_rgba(64,53,47,0.04)]">
          <div className="hidden grid-cols-12 border-b border-[#DED3C5] bg-[#EDE3D5]/65 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#88796D] sm:grid">
            <div className="col-span-7">Title</div>
            <div className="col-span-3">Format &amp; Size</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="divide-y divide-[#DED3C5]">
            {PROJECT_DOWNLOADS.map((file) => (
              <div
                key={file.filename}
                className="grid items-center gap-4 px-6 py-4 transition-colors hover:bg-[#F7F2E9]/70 sm:grid-cols-12"
              >
                <div className="sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-sm font-semibold text-[#40352F]">
                      {file.title}
                    </span>
                    <span className="rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-2.5 py-0.5 text-[10px] font-semibold text-[#40352F]">
                      {file.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#88796D]">
                    {file.description}
                  </p>
                </div>

                <div className="font-mono-code text-xs font-medium text-[#88796D] sm:col-span-3">
                  {file.formatSize}
                </div>

                <div className="sm:col-span-2 sm:text-right">
                  <a
                    href={file.href}
                    download={file.filename}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C58E72] px-4 py-2 text-xs font-semibold text-[#FFFCF7] transition-colors hover:bg-[#AD7458]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#40352F]/70 p-4 backdrop-blur-xs"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DED3C5] pb-3">
              <p className="text-sm font-semibold text-[#40352F]">{zoomed.alt}</p>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close diagram preview"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DED3C5] bg-[#EDE3D5] text-[#40352F] hover:bg-[#C58E72] hover:text-[#FFFCF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 max-h-[72vh] overflow-auto rounded-2xl bg-white p-2">
              <img
                src={zoomed.src}
                alt={zoomed.alt}
                className="mx-auto max-h-[68vh] w-auto object-contain"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#88796D]">{zoomed.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
