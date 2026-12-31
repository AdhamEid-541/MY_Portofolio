"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectImage } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  images: ProjectImage[];
  title: string;
}

/**
 * Interactive multi-image gallery with thumbnail selector and keyboard-accessible lightbox.
 */
export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = images.length;
  const active = images[activeIndex] ?? images[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, count]);

  if (!active) return null;

  return (
    <div className="space-y-4">
      {/* Main featured image */}
      <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E121A]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Inspect image ${activeIndex + 1} of ${count} in full screen`}
          className="relative block aspect-[16/9] w-full overflow-hidden bg-[#090B10] text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.url}
            alt={active.caption || `${title} preview ${activeIndex + 1}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#090B10]/80 px-3 py-1.5 font-mono text-[11px] text-slate-200 opacity-90 backdrop-blur-md transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Expand</span>
          </span>
        </button>

        {active.caption && (
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] bg-[#0B0F17] px-5 py-3">
            <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
              {active.caption}
            </p>
            {count > 1 && (
              <span className="shrink-0 font-mono text-[11px] text-slate-500">
                {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
          {images.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              className={cn(
                "relative aspect-[16/10] overflow-hidden rounded-xl border transition-all",
                idx === activeIndex
                  ? "border-cyan-400 ring-2 ring-cyan-400/30"
                  : "border-white/[0.08] opacity-65 hover:border-white/25 hover:opacity-100"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.caption || `${title} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070B]/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((i) => (i - 1 + count) % count);
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#090B10]/80 text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((i) => (i + 1) % count);
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#090B10]/80 text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-h-[88vh] max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#090B10]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.url}
              alt={active.caption || title}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
            {active.caption && (
              <p className="border-t border-white/10 px-5 py-3 text-center text-sm text-slate-300">
                {active.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
