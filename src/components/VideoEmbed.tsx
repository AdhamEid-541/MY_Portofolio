import { ExternalLink, PlayCircle } from "lucide-react";
import { parseVideoUrl } from "@/lib/media";

interface VideoEmbedProps {
  url: string;
  title: string;
}

export function VideoEmbed({ url, title }: VideoEmbedProps) {
  const parsed = parseVideoUrl(url);
  if (!parsed) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <PlayCircle className="h-4 w-4 text-cyan-400" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold tracking-tight text-slate-100">
          Demo Video
        </h2>
      </div>

      {parsed.kind === "iframe" && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090B10]">
          <iframe
            src={parsed.embedUrl}
            title={`${title} — ${parsed.provider} video demo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="h-full w-full"
          />
        </div>
      )}

      {parsed.kind === "video" && (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090B10]">
          <video
            src={parsed.src}
            controls
            preload="metadata"
            className="aspect-video w-full bg-black"
          >
            Your browser does not support embedded video playback.
          </video>
        </div>
      )}

      {parsed.kind === "link" && (
        <a
          href={parsed.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.1] bg-[#0E121A] px-5 py-3.5 text-sm font-medium text-cyan-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10"
        >
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          <span>Watch External Demo Video</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </section>
  );
}
