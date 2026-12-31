"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

/**
 * Sticky floating WhatsApp button visible across public portfolio pages.
 * Hidden on /admin so it doesn't overlap dashboard action buttons.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Adham Eid on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#0D1A16]/90 px-4 py-3 text-sm font-semibold text-emerald-200 shadow-[0_10px_32px_rgba(0,0,0,0.5),0_0_24px_rgba(16,185,129,0.22)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-500 hover:text-[#04130D] hover:shadow-[0_12px_36px_rgba(16,185,129,0.38)]"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 group-hover:bg-white" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 group-hover:bg-[#04130D]" />
      </span>
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Message Me</span>
    </a>
  );
}
