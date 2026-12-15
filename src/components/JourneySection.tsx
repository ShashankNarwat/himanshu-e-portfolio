"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/portfolioData";

export default function JourneySection() {
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
            Milestones
          </span>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
            My Journey
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#88796D]">
          Key educational steps, hackathons, tech expos, and project milestones along the way.
        </p>
      </div>

      <div className="relative pl-8 sm:pl-12">
        {/* Vertical Connecting Line */}
        <div className="absolute bottom-3 left-3.5 top-3 w-px bg-[#DED3C5] sm:left-5" />

        <div className="space-y-6">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="relative"
            >
              {/* Small Circular Location Marker */}
              <span className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#DED3C5] bg-[#FFFCF7] text-[#C58E72] shadow-xs sm:-left-12 sm:h-10 sm:w-10">
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>

              <div className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 transition-colors hover:border-[#C58E72]/60 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EDE3D5] px-3 py-1 text-xs font-semibold text-[#40352F]">
                    {item.stage}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#88796D]">
                    <MapPin className="h-3.5 w-3.5 text-[#C58E72]" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-xl font-semibold text-[#40352F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#88796D]">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
