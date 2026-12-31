import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Download,
  FileText,
  Layers,
  MessageCircle,
  UserCheck,
} from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectGallery } from "@/components/ProjectGallery";
import { RichDescription } from "@/components/RichDescription";
import { VideoEmbed } from "@/components/VideoEmbed";
import { SITE } from "@/data/site";
import { getProjectBySlug, listProjects } from "@/lib/db";
import { formatShortDate, safeHref } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${SITE.name}`,
      description: project.summary,
      images: project.images[0]?.url ? [{ url: project.images[0].url }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    listProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const related = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb back link */}
      <div className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-cyan-300">
            {project.category}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
            {project.status}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-400">
            {project.year}
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h1>

        {project.subtitle && (
          <p className="mt-3 max-w-3xl text-lg text-slate-300 sm:text-xl">
            {project.subtitle}
          </p>
        )}

        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
          {project.summary}
        </p>

        {/* Action buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.pdfUrl && (
            <a
              href={safeHref(project.pdfUrl)}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#04130D] transition-colors hover:bg-emerald-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{project.pdfLabel || "Download PDF"}</span>
            </a>
          )}

          {project.links.map((lnk) => (
            <a
              key={`${lnk.label}-${lnk.url}`}
              href={safeHref(lnk.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <span>{lnk.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}

          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-400 hover:text-[#061018]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask About This Project</span>
          </a>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Gallery, Metrics, Write-up, Video */}
        <div className="space-y-10 lg:col-span-8">
          {project.images.length > 0 && (
            <ProjectGallery images={project.images} title={project.title} />
          )}

          {/* Benchmark Metrics */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-5"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    {m.label}
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold text-cyan-300 sm:text-[26px]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Rich Technical Description */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6 sm:p-8">
            <RichDescription text={project.description} />
          </section>

          {/* Embedded Video */}
          {project.videoUrl && <VideoEmbed url={project.videoUrl} title={project.title} />}
        </div>

        {/* Right Sidebar: Spec Sheet */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {/* Project Specs */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan-400">
                Project Metadata
              </h2>
              <dl className="mt-4 divide-y divide-white/[0.06] text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="inline-flex items-center gap-2 text-slate-500">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Role</span>
                  </dt>
                  <dd className="text-right font-medium text-slate-100">{project.role}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="inline-flex items-center gap-2 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Year</span>
                  </dt>
                  <dd className="font-mono text-slate-200">{project.year}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="inline-flex items-center gap-2 text-slate-500">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Domain</span>
                  </dt>
                  <dd className="text-slate-200">{project.category}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500">Last Updated</dt>
                  <dd className="font-mono text-xs text-slate-400">
                    {formatShortDate(project.updatedAt)}
                  </dd>
                </div>
              </dl>

              {/* Tech Stack Tags */}
              {project.techStack.length > 0 && (
                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    Tech Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.09] bg-[#090B10] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* PDF Card */}
              {project.pdfUrl && (
                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <a
                    href={safeHref(project.pdfUrl)}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3.5 transition-colors hover:border-emerald-300/50 hover:bg-emerald-400/15"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-semibold text-emerald-200">
                          {project.pdfLabel || "Technical Document"}
                        </div>
                        <div className="font-mono text-[10px] text-emerald-300/70">
                          PDF Download
                        </div>
                      </div>
                    </div>
                    <Download className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* External Links */}
              {project.links.length > 0 && (
                <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    External Links
                  </h3>
                  {project.links.map((lnk) => (
                    <a
                      key={`${lnk.label}-${lnk.url}-side`}
                      href={safeHref(lnk.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#090B10] px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Direct CTA Card */}
            <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#0F1B26] to-[#0E121A] p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Need a similar system?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Message me directly on WhatsApp to discuss custom AI model training, ROS 2
                robotics work, or hiring inquiries.
              </p>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#061018] transition-colors hover:bg-cyan-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Me</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-white/[0.07] pt-14">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-white">More Projects</h2>
            <Link
              href="/projects"
              className="font-mono text-xs text-cyan-300 hover:text-cyan-200"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((p, idx) => (
              <ProjectCard key={p.id} project={p} index={idx} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
