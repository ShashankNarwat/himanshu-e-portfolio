"use client";

import { motion } from "framer-motion";
import { GraduationCap, School, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-10 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          Academic Record
        </span>
        <h2 className="font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
          Education
        </h2>
      </div>

      {/* Horizontal Academic Timeline */}
      <div className="relative">
        {/* Horizontal connector line on desktop */}
        <div className="hidden lg:block absolute left-8 right-8 top-9 h-px bg-[#DED3C5]" />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Card 1: Class 10 */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 shadow-[0_6px_20px_rgba(64,53,47,0.04)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#DED3C5] bg-[#EDE3D5] text-[#C58E72]">
                <School className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#EDE3D5] px-3 py-1 text-xs font-semibold text-[#40352F]">
                Class 10
              </span>
            </div>

            <h3 className="font-editorial text-xl font-semibold text-[#40352F]">
              {EDUCATION.school.institution}
            </h3>
            <p className="mt-1 text-sm text-[#88796D]">Secondary Schooling</p>

            <div className="mt-6 flex items-baseline justify-between rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-4 py-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#88796D]">
                Verified Score
              </span>
              <span className="font-editorial text-2xl font-semibold text-[#C58E72]">
                {EDUCATION.school.milestones[0].score}
              </span>
            </div>
          </motion.article>

          {/* Card 2: Class 12 */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="relative rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 shadow-[0_6px_20px_rgba(64,53,47,0.04)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#DED3C5] bg-[#EDE3D5] text-[#C58E72]">
                <School className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#EDE3D5] px-3 py-1 text-xs font-semibold text-[#40352F]">
                Class 12
              </span>
            </div>

            <h3 className="font-editorial text-xl font-semibold text-[#40352F]">
              {EDUCATION.school.institution}
            </h3>
            <p className="mt-1 text-sm text-[#88796D]">Senior Secondary Schooling</p>

            <div className="mt-6 flex items-baseline justify-between rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-4 py-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#88796D]">
                Verified Score
              </span>
              <span className="font-editorial text-2xl font-semibold text-[#C58E72]">
                {EDUCATION.school.milestones[1].score}
              </span>
            </div>
          </motion.article>

          {/* Card 3: Manav Rachna University */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="relative rounded-3xl border border-[#C58E72]/50 bg-[#EDE3D5]/65 p-6 shadow-[0_6px_20px_rgba(64,53,47,0.05)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#C58E72] text-[#FFFCF7]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-3 py-1 text-xs font-semibold text-[#40352F]">
                {EDUCATION.university.status}
              </span>
            </div>

            <h3 className="font-editorial text-xl font-semibold text-[#40352F]">
              {EDUCATION.university.institution}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#40352F]">
              {EDUCATION.university.program}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#88796D]">
              <MapPin className="h-3.5 w-3.5 text-[#C58E72]" />
              <span>{EDUCATION.university.location}</span>
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {EDUCATION.university.coursework.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-2.5 py-0.5 text-[11px] font-medium text-[#40352F]"
                >
                  {subject}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
