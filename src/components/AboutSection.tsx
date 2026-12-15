"use client";

import { motion } from "framer-motion";
import { MapPin, Compass, BookOpen } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-10 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          Profile
        </span>
        <h2 className="font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
          About Me
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="grid gap-10 lg:grid-cols-12"
      >
        {/* Left Side: Photo, Location Card & Short Introduction */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 shadow-[0_8px_24px_rgba(64,53,47,0.04)]">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="h-20 w-20 rounded-2xl border border-[#DED3C5] object-cover object-top"
              />
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#40352F]">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-[#88796D]">
                  B.Tech Computer Science &amp; Engineering
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[#DED3C5] bg-[#EDE3D5] p-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58E72]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#88796D]">
                    Based In
                  </p>
                  <p className="text-sm font-semibold text-[#40352F]">
                    {PROFILE.location}
                  </p>
                  <p className="mt-0.5 text-xs text-[#88796D]">
                    {PROFILE.university}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#88796D]">
              {PROFILE.aboutLeftNote}
            </p>
          </div>
        </div>

        {/* Right Side: About Himanshu, Education Overview & Grounded Interests */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="space-y-4 rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 sm:p-8">
            <h3 className="font-editorial text-2xl font-medium text-[#40352F]">
              Learning by building, testing, and explaining.
            </h3>
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-[15px] leading-relaxed text-[#88796D]">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 grid gap-4 border-t border-[#DED3C5] pt-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F7F2E9] p-4 border border-[#DED3C5]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#40352F]">
                  <BookOpen className="h-4 w-4 text-[#C58E72]" />
                  <span>Academic Path</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#88796D]">
                  SRS International School (Class 10 &amp; 12) to B.Tech CSE at Manav Rachna University.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F2E9] p-4 border border-[#DED3C5]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#40352F]">
                  <Compass className="h-4 w-4 text-[#C58E72]" />
                  <span>Current Focus</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#88796D]">
                  Applied Machine Learning (Random Forests), Java OOPS, DBMS, and collaborative hackathons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
