import { FileSpreadsheet } from "lucide-react";
import type { Logo } from "@/content/skills";

/** Logos keep their brand colours on a white tile, so they stay readable in both themes. */
export function SkillLogo({ logo }: { logo?: Logo }) {
  return (
    <span className="flex size-20 items-center justify-center rounded-2xl border border-line bg-white transition-transform hover:-rotate-6 sm:size-24">
      {logo && "src" in logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt="" aria-hidden="true" className="size-10 sm:size-12" />
      ) : logo ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-10 sm:size-12" fill={`#${logo.hex}`}>
          <path d={logo.path} />
        </svg>
      ) : (
        <FileSpreadsheet className="size-10 sm:size-12 text-[#7a1f3d]" strokeWidth={1.6} aria-hidden="true" />
      )}
    </span>
  );
}
