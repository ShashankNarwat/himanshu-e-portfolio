import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
}: PageHeaderProps) {
  return (
    <div className="border-b border-[#DED3C5] bg-[#EDE3D5]/45">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href={backHref}
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-[#DED3C5] bg-[#FFFCF7] px-3.5 py-1 text-xs font-medium text-[#88796D] transition-colors hover:text-[#40352F]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C58E72]" />
          <span>{backLabel}</span>
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E72]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#40352F] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#88796D] sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
