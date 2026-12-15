"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
            Verified Capabilities
          </span>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
            Skills &amp; Tools
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#88796D]">
            Every skill listed here comes directly from my Random Forest machine learning notebook, B.Tech Computer Science coursework, and verified campus events — labeled by practical depth rather than guessed percentages.
          </p>
        </div>

        <div className="space-y-5 rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 sm:p-8 lg:col-span-8">
          {SKILLS.map((skill, index) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#40352F] sm:text-[15px]">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-[#88796D]">{skill.evidence}</p>
                </div>
                <span className="rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-2.5 py-0.5 text-[11px] font-semibold text-[#40352F]">
                  {skill.levelLabel}
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EDE3D5]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.barWidth}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: index * 0.05, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#C58E72]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
