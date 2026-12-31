import Link from "next/link";
import { ArrowUpRight, FileText, PlayCircle, Sparkles } from "lucide-react";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cover = project.images[0];
  const displayIndex =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E121A] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_18px_48px_rgba(0,0,0,0.45),0_0_0_1px_rgba(34,211,238,0.12)]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#090B10]">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.url}
            alt={cover.caption || project.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="bg-engineering-grid flex h-full w-full items-center justify-center">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-600">
              No Preview Image
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E121A]/90 via-[#0E121A]/15 to-transparent" />

        {/* Top badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090B10]/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-cyan-300 backdrop-blur-md">
            {displayIndex && <span className="text-slate-500">{displayIndex}</span>}
            <span>{project.category}</span>
          </span>

          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-[#090B10]/80 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* Media indicators */}
        {(project.videoUrl || project.pdfUrl || project.images.length > 1) && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
            {project.videoUrl && (
              <span
                title="Includes embedded video"
                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#090B10]/85 px-2 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-md"
              >
                <PlayCircle className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                <span>Video</span>
              </span>
            )}
            {project.pdfUrl && (
              <span
                title="Includes downloadable PDF"
                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#090B10]/85 px-2 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-md"
              >
                <FileText className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                <span>PDF</span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-cyan-300 sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              {project.year} · {project.status}
            </p>
          </div>
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300",
              "group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-300"
            )}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
          {project.summary}
        </p>

        {/* Tech tags */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.techStack.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tag}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md border border-white/[0.06] bg-transparent px-2 py-1 font-mono text-[11px] text-slate-500">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
