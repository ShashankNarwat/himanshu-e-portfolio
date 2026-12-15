"use client";

import { motion } from "framer-motion";
import { Award, Code2, HeartHandshake, Presentation } from "lucide-react";
import { ACHIEVEMENTS, AchievementItem } from "@/data/portfolioData";

function AchievementIcon({ name }: { name: AchievementItem["iconName"] }) {
  switch (name) {
    case "trophy":
      return <Award className="h-5 w-5 text-[#C58E72]" />;
    case "code":
      return <Code2 className="h-5 w-5 text-[#C58E72]" />;
    case "presentation":
      return <Presentation className="h-5 w-5 text-[#C58E72]" />;
    case "heart":
      return <HeartHandshake className="h-5 w-5 text-[#C58E72]" />;
  }
}

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          Highlights
        </span>
        <h2 className="font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
          Verified Achievements
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="flex flex-col justify-between rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 shadow-[0_6px_18px_rgba(64,53,47,0.03)]"
          >
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]">
                <AchievementIcon name={item.iconName} />
              </div>
              <h3 className="font-editorial text-lg font-semibold leading-snug text-[#40352F]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#88796D]">
                {item.description}
              </p>
            </div>
            <p className="mt-4 border-t border-[#DED3C5] pt-3 text-[11px] font-semibold text-[#C58E72]">
              {item.source}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
