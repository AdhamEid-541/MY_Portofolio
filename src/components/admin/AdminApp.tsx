"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  LogOut,
  Pencil,
  PlayCircle,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { Project } from "@/types/project";
import type { StorageBackend } from "@/lib/db";
import type { UploadBackend } from "@/lib/blob";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { ProjectFormModal } from "@/components/admin/ProjectFormModal";
import { formatShortDate } from "@/lib/utils";

interface AdminAppProps {
  initialAuthenticated: boolean;
  initialAuthConfigured: boolean;
  initialDatabaseBackend: StorageBackend;
  initialUploadBackend: UploadBackend;
}

export function AdminApp({
  initialAuthenticated,
  initialAuthConfigured,
  initialDatabaseBackend,
  initialUploadBackend,
}: AdminAppProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [authConfigured] = useState(initialAuthConfigured);
  const [databaseBackend] = useState(initialDatabaseBackend);
  const [uploadBackend] = useState(initialUploadBackend);

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(initialAuthenticated);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const showToast = useCallback((kind: "success" | "error", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects", { cache: "no-store" });
      const data = (await res.json()) as { projects?: Project[]; error?: string };
      if (!res.ok) {
        showToast("error", data.error || "Failed to fetch projects.");
        return;
      }
      setProjects(data.projects ?? []);
    } catch {
      showToast("error", "Network error loading projects.");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    // Intentional: fetch projects from the server whenever auth state flips to
    // true. This synchronizes local state with an external system (the API),
    // which is exactly what effects are for — not the "derived state" anti-pattern.
    if (authenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void fetchProjects();
    }
  }, [authenticated, fetchProjects]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setProjects([]);
  }

  async function handleDelete(project: Project) {
    const confirmed = window.confirm(
      `Delete "${project.title}" permanently from the live portfolio?`
    );
    if (!confirmed) return;

    setDeletingId(project.id);
    try {
      const res = await fetch(`/api/projects/${project.id}`, { method: "DELETE" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        showToast("error", data.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      showToast("success", `Deleted "${project.title}".`);
    } catch {
      showToast("error", "Network error while deleting project.");
    } finally {
      setDeletingId(null);
    }
  }

  if (!authenticated) {
    return (
      <AdminLogin
        authConfigured={authConfigured}
        onSuccess={() => setAuthenticated(true)}
      />
    );
  }

  const dbLabel =
    databaseBackend === "postgres"
      ? "Neon Postgres (Cloud)"
      : databaseBackend === "local-file"
        ? "Local Dev JSON (.data/projects.json)"
        : "Setup Required (Read-Only Seed)";

  const uploadLabel =
    uploadBackend === "vercel-blob"
      ? "Vercel Blob (Cloud)"
      : uploadBackend === "local-disk"
        ? "Local Dev Disk (.data/uploads)"
        : "Unconfigured (Paste URLs or connect Blob)";

  const featuredCount = projects.filter((p) => p.featured).length;
  const withPdfCount = projects.filter((p) => Boolean(p.pdfUrl)).length;
  const withVideoCount = projects.filter((p) => Boolean(p.videoUrl)).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-xl ${
            toast.kind === "success"
              ? "border-emerald-400/35 bg-[#091813]/95 text-emerald-200"
              : "border-rose-400/35 bg-[#1B0C10]/95 text-rose-200"
          }`}
        >
          {toast.kind === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-rose-400" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
            Admin Console // Self-Service CMS
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Manage Portfolio Projects
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Add, edit, or delete projects below. Updates publish immediately to the live site.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08]"
          >
            <ExternalLink className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            disabled={databaseBackend === "read-only-seed"}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#061018] transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Project</span>
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-400 transition-colors hover:border-rose-400/35 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Cloud Storage Setup Warning on Vercel if unconfigured */}
      {databaseBackend === "read-only-seed" && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5 text-sm text-amber-100">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">Connect Vercel Storage to enable live editing</p>
            <p className="text-xs leading-relaxed text-amber-200/85">
              In your Vercel project dashboard, open the <strong>Storage</strong> tab and add{" "}
              <strong>Neon Postgres</strong> (sets{" "}
              <code className="rounded bg-black/30 px-1 font-mono">DATABASE_URL</code>) and{" "}
              <strong>Vercel Blob</strong> (sets{" "}
              <code className="rounded bg-black/30 px-1 font-mono">BLOB_READ_WRITE_TOKEN</code>),
              then redeploy. The database table and sample projects are created automatically.
            </p>
          </div>
        </div>
      )}

      {/* Backend status + Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-4 sm:col-span-2">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            <Database className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Active Storage</span>
          </div>
          <div className="mt-2 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Database:</span>
              <span className="font-mono text-emerald-300">{dbLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">File Uploads:</span>
              <span className="font-mono text-cyan-300">{uploadLabel}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            Total Projects
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white">
            {projects.length}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            Featured
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-cyan-300">
            {featuredCount}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0E121A] p-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            PDF / Video
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-emerald-300">
            {withPdfCount} / {withVideoCount}
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E121A]">
        {loading ? (
          <div className="p-12 text-center font-mono text-xs text-slate-500">
            Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="p-14 text-center">
            <p className="font-display text-lg font-medium text-white">No projects yet</p>
            <p className="mt-2 text-sm text-slate-400">
              Click “Add Project” above to publish your first portfolio entry.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {projects.map((project) => {
              const thumb = project.images[0]?.url;
              return (
                <div
                  key={project.id}
                  className="flex flex-col gap-4 p-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#090B10]">
                      {thumb ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumb}
                          alt={project.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-mono text-[9px] text-slate-600">
                          NO IMG
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-display text-base font-semibold text-white">
                          {project.title}
                        </h3>
                        <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-500">
                        <span>/projects/{project.slug}</span>
                        <span>{project.year}</span>
                        <span>Updated {formatShortDate(project.updatedAt)}</span>
                        {project.pdfUrl && (
                          <span className="inline-flex items-center gap-1 text-emerald-400/80">
                            <FileText className="h-3 w-3" /> PDF
                          </span>
                        )}
                        {project.videoUrl && (
                          <span className="inline-flex items-center gap-1 text-cyan-400/80">
                            <PlayCircle className="h-3 w-3" /> Video
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setEditing(project);
                        setModalOpen(true);
                      }}
                      disabled={databaseBackend === "read-only-seed"}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-400/20 disabled:opacity-50"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(project)}
                      disabled={
                        deletingId === project.id || databaseBackend === "read-only-seed"
                      }
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] p-2 text-slate-400 transition-colors hover:border-rose-400/35 hover:bg-rose-500/10 hover:text-rose-300 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <ProjectFormModal
          initialProject={editing}
          uploadEnabled={uploadBackend !== "unconfigured"}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSaved={(saved, isEdit) => {
            setModalOpen(false);
            setEditing(null);
            setProjects((prev) =>
              isEdit
                ? prev.map((p) => (p.id === saved.id ? saved : p))
                : [saved, ...prev]
            );
            showToast(
              "success",
              isEdit
                ? `Updated "${saved.title}" — live now.`
                : `Published "${saved.title}" — live now.`
            );
          }}
        />
      )}
    </div>
  );
}
