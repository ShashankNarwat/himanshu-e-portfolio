"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "ML Project", href: "/projects/used-car-price-prediction" },
  { label: "Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "My Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/projects") return pathname === "/projects";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DED3C5] bg-[#F7F2E9]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-[#40352F] transition-opacity hover:opacity-80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DED3C5] bg-[#EDE3D5] font-editorial text-sm font-semibold text-[#40352F]">
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-editorial text-base font-semibold tracking-tight sm:text-lg">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] text-[#88796D] sm:block">
              {PROFILE.location}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EDE3D5] text-[#40352F]"
                    : "text-[#88796D] hover:bg-[#EDE3D5]/50 hover:text-[#40352F]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DED3C5] bg-[#FFFCF7] text-[#40352F] lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#DED3C5] bg-[#FFFCF7] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#EDE3D5] text-[#40352F]"
                      : "text-[#40352F] hover:bg-[#EDE3D5]/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
