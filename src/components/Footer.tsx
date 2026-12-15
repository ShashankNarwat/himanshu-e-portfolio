import Link from "next/link";
import { PROFILE } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-[#DED3C5] bg-[#EDE3D5]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[#88796D] sm:flex-row sm:px-8">
        <div className="flex items-center gap-2 text-[#40352F]">
          <span className="font-editorial text-sm font-semibold">{PROFILE.name}</span>
          <span>·</span>
          <span className="text-[#88796D]">{PROFILE.location}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/" className="hover:text-[#40352F]">
            Home
          </Link>
          <Link href="/about" className="hover:text-[#40352F]">
            About
          </Link>
          <Link href="/projects/used-car-price-prediction" className="hover:text-[#40352F]">
            ML Project
          </Link>
          <Link href="/certificates" className="hover:text-[#40352F]">
            Certificates
          </Link>
          <Link href="/journey" className="hover:text-[#40352F]">
            My Journey
          </Link>
          <Link href="/contact" className="hover:text-[#40352F]">
            Contact
          </Link>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#C58E72] hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
