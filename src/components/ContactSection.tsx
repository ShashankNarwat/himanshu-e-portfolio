"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Linkedin,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20"
    >
      <div className="mb-10 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          Get In Touch
        </span>
        <h2 className="font-editorial text-3xl font-semibold text-[#40352F] sm:text-4xl">
          Contact
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="grid gap-8 lg:grid-cols-12"
      >
        {/* Left: Verified LinkedIn & Location */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#DED3C5] bg-[#EDE3D5]/75 p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#40352F]">
              Let&apos;s connect.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#88796D]">
              Whether you want to discuss machine learning projects, hackathon collaborations, or student developer opportunities, feel free to reach out on LinkedIn or leave a note here.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] px-4 py-3.5 text-sm font-semibold text-[#40352F] transition-colors hover:border-[#C58E72]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE3D5] text-[#C58E72]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium text-[#88796D]">
                      LinkedIn Profile
                    </span>
                    <span>himanshu-narwat-772680381</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#C58E72]" />
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-[#DED3C5] bg-[#FFFCF7] px-4 py-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE3D5] text-[#C58E72]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-medium text-[#88796D]">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-[#40352F]">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#88796D]">
            Direct contact is available through the verified LinkedIn profile linked above.
          </p>
        </div>

        {/* Right: Clean Contact Form */}
        <div className="rounded-3xl border border-[#DED3C5] bg-[#FFFCF7] p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-start justify-center space-y-4 py-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDE3D5] text-[#C58E72]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-[#40352F]">
                Thank you, {name}.
              </h3>
              <p className="text-sm leading-relaxed text-[#88796D]">
                Your message draft has been recorded in this session. For a direct response, please connect with me on{" "}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C58E72] underline"
                >
                  LinkedIn
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setSenderEmail("");
                  setMessage("");
                }}
                className="rounded-full border border-[#DED3C5] bg-[#EDE3D5] px-5 py-2 text-xs font-semibold text-[#40352F] hover:bg-[#C58E72] hover:text-[#FFFCF7]"
              >
                Write Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#40352F]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-4 py-3 text-sm text-[#40352F] placeholder:text-[#88796D]/70 focus:border-[#C58E72] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#40352F]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-4 py-3 text-sm text-[#40352F] placeholder:text-[#88796D]/70 focus:border-[#C58E72] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#40352F]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a short note..."
                  className="w-full resize-none rounded-2xl border border-[#DED3C5] bg-[#F7F2E9] px-4 py-3 text-sm text-[#40352F] placeholder:text-[#88796D]/70 focus:border-[#C58E72] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#C58E72] px-6 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#AD7458]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
