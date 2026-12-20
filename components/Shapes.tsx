import type { ReactNode } from "react";

/** Four-pointed star. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c1 7.2 4.8 11 12 12-7.2 1-11 4.8-12 12-1-7.2-4.8-11-12-12C7.200 11 11 7.200 12 0Z" />
    </svg>
  );
}

const BURST_TIPS = 18;
const burstPoints = Array.from({ length: BURST_TIPS * 2 }, (_, i) => {
  const radius = i % 2 ? 40 : 50;
  const angle = (Math.PI * i) / BURST_TIPS;
  return `${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

/** Spiky badge with text in the middle. The caller positions it (it needs a position class). */
export function Burst({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`flex items-center justify-center text-center ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full text-pop" fill="currentColor">
        <polygon points={burstPoints} />
      </svg>
      <span className="relative max-w-[5.5em] font-display font-bold text-on-pop">{children}</span>
    </span>
  );
}

/** Hand-drawn style wave under the tagline. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 14" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M2 7q10-10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 16 0" />
    </svg>
  );
}

/** Running strip of words. Decorative, because the same words appear in the page itself. */
export function Ticker({ words }: { words: string[] }) {
  const half = [...words, ...words, ...words];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line bg-band py-3">
      <div className="ticker flex w-max">
        {[...half, ...half].map((word, i) => (
          <span key={i} className="flex items-center font-display text-lg font-semibold whitespace-nowrap">
            {word}
            <Sparkle className="mx-6 size-4 text-rose" />
          </span>
        ))}
      </div>
    </div>
  );
}
