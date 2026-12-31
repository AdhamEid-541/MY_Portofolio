import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Bespoke geometric AE monogram designed for Adham Eid.
 * Blends precision robotics framing with a signal-node accent.
 */
export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Adham Eid — Home"
      className={cn("group inline-flex items-center gap-3 focus-visible:rounded-lg", className)}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#0E121A] shadow-[0_0_20px_rgba(34,211,238,0.08)] transition-all duration-300 group-hover:border-cyan-400/60 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.2)]">
        <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M14 46L26 16H31L36.5 29.5"
            stroke="#F1F5F9"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 35.5H32"
            stroke="#22D3EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M40 18H51M40 32H49M40 46H51M40 18V46"
            stroke="#22D3EE"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="18" r="3" fill="#10B981" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-white sm:text-[15px]">
            Adham Eid
          </span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-400/80">
            AI · Robotics
          </span>
        </span>
      )}
    </Link>
  );
}
