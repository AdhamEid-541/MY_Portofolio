import type { Metadata } from "next";
import Link from "next/link";
import { Lock, MessageCircle } from "lucide-react";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { listProjects } from "@/lib/db";
import { SITE } from "@/data/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Adham Eid's AI/ML model training, computer vision, edge inference, and autonomous robotics engineering projects.",
};

export default async function ProjectsPage() {
  const projects = await listProjects();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/[0.07] pb-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
            Projects // Case Studies
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering Portfolio
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A curated archive of AI model training pipelines, edge vision systems, and ROS 2
            robotics stacks. Open any project for image galleries, demo videos, technical PDFs,
            and architecture breakdowns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/35 hover:text-cyan-200"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Manage Projects</span>
          </Link>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#061018] transition-colors hover:bg-cyan-300"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Message Me</span>
          </a>
        </div>
      </div>

      <ProjectsBrowser projects={projects} />
    </div>
  );
}
