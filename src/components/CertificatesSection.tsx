"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Eye, X } from "lucide-react";
import { CERTIFICATES, CertificateItem } from "@/data/portfolioData";

export default function CertificatesSection() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
            Verified Credentials
          </span>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
            Certificates &amp; Participation
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#88796D]">
          Every document shown below is an authentic certificate from hackathons, tech expos, workshops, and volunteering.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {CERTIFICATES.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-4 shadow-[0_6px_22px_rgba(64,53,47,0.04)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl border border-[#DED3C5] bg-[#EDE3D5]">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#DED3C5] bg-[#FFFCF7]/95 px-3 py-1 text-[11px] font-semibold text-[#40352F]">
                  {cert.category}
                </span>
              </div>

              <div className="mt-4 px-1">
                <div className="flex items-center gap-2 text-xs text-[#88796D]">
                  <Award className="h-3.5 w-3.5 text-[#C58E72]" />
                  <span>{cert.organization}</span>
                </div>
                <h3 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[#40352F]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#88796D]">
                  {cert.achievement}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#DED3C5] px-1 pt-3.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#88796D]">
                <Calendar className="h-3.5 w-3.5 text-[#C58E72]" />
                <span>{cert.date}</span>
              </span>

              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE3D5] px-3.5 py-1.5 text-xs font-semibold text-[#40352F] transition-colors hover:bg-[#C58E72] hover:text-[#FFFCF7]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Certificate</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#40352F]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DED3C5] pb-3">
              <div>
                <p className="text-xs font-semibold text-[#C58E72]">
                  {activeCert.organization} · {activeCert.date}
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[#40352F]">
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DED3C5] bg-[#EDE3D5] text-[#40352F] hover:bg-[#C58E72] hover:text-[#FFFCF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-[70vh] overflow-auto rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] p-2">
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="mx-auto max-h-[66vh] w-auto rounded-xl object-contain"
              />
            </div>

            <p className="mt-3 text-xs text-[#88796D]">{activeCert.achievement}</p>
          </div>
        </div>
      )}

      <div className="mt-16 h-px w-full bg-[#DED3C5]" />
    </section>
  );
}
