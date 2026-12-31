"use client";

import { useState, type FormEvent } from "react";
import {
  FileText,
  ImagePlus,
  Link2,
  Loader2,
  Plus,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  type Project,
  type ProjectImage,
  type ProjectLink,
  type ProjectMetric,
} from "@/types/project";
import { slugify } from "@/lib/utils";

interface ProjectFormModalProps {
  initialProject: Project | null;
  uploadEnabled: boolean;
  onClose: () => void;
  onSaved: (project: Project, isEdit: boolean) => void;
}

export function ProjectFormModal({
  initialProject,
  uploadEnabled,
  onClose,
  onSaved,
}: ProjectFormModalProps) {
  const isEdit = Boolean(initialProject);

  const [title, setTitle] = useState(initialProject?.title ?? "");
  const [slug, setSlug] = useState(initialProject?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [subtitle, setSubtitle] = useState(initialProject?.subtitle ?? "");
  const [category, setCategory] = useState(initialProject?.category ?? PROJECT_CATEGORIES[0]);
  const [status, setStatus] = useState(initialProject?.status ?? PROJECT_STATUSES[0]);
  const [year, setYear] = useState(initialProject?.year ?? String(new Date().getFullYear()));
  const [role, setRole] = useState(initialProject?.role ?? "Lead Engineer");
  const [featured, setFeatured] = useState(initialProject?.featured ?? true);
  const [summary, setSummary] = useState(initialProject?.summary ?? "");
  const [description, setDescription] = useState(initialProject?.description ?? "");

  const [techStack, setTechStack] = useState<string[]>(initialProject?.techStack ?? []);
  const [tagDraft, setTagDraft] = useState("");

  const [metrics, setMetrics] = useState<ProjectMetric[]>(initialProject?.metrics ?? []);
  const [images, setImages] = useState<ProjectImage[]>(initialProject?.images ?? []);
  const [imageUrlDraft, setImageUrlDraft] = useState("");
  const [imageCaptionDraft, setImageCaptionDraft] = useState("");

  const [links, setLinks] = useState<ProjectLink[]>(initialProject?.links ?? []);
  const [videoUrl, setVideoUrl] = useState(initialProject?.videoUrl ?? "");
  const [pdfUrl, setPdfUrl] = useState(initialProject?.pdfUrl ?? "");
  const [pdfLabel, setPdfLabel] = useState(
    initialProject?.pdfLabel ?? "Download Technical PDF"
  );

  const [uploadingKind, setUploadingKind] = useState<"" | "images" | "pdfs" | "videos">("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  }

  function addTag() {
    const raw = tagDraft
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (raw.length === 0) return;
    setTechStack((prev) => Array.from(new Set([...prev, ...raw])));
    setTagDraft("");
  }

  function addImageByUrl() {
    const url = imageUrlDraft.trim();
    if (!url) return;
    setImages((prev) => [...prev, { url, caption: imageCaptionDraft.trim() }]);
    setImageUrlDraft("");
    setImageCaptionDraft("");
  }

  async function uploadAsset(file: File, kind: "images" | "pdfs" | "videos"): Promise<string | null> {
    setError("");
    setUploadingKind(kind);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", kind);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Upload failed.");
        return null;
      }
      return data.url;
    } catch {
      setError("Network error during file upload.");
      return null;
    } finally {
      setUploadingKind("");
    }
  }

  async function handleImageUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      const url = await uploadAsset(file, "images");
      if (url) {
        setImages((prev) => [...prev, { url, caption: "" }]);
      }
    }
  }

  async function handlePdfUpload(file: File | undefined) {
    if (!file) return;
    const url = await uploadAsset(file, "pdfs");
    if (url) {
      setPdfUrl(url);
    }
  }

  async function handleVideoUpload(file: File | undefined) {
    if (!file) return;
    const url = await uploadAsset(file, "videos");
    if (url) {
      setVideoUrl(url);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    // Flush any pending tag in input box
    const pendingTags = tagDraft
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const finalTags = Array.from(new Set([...techStack, ...pendingTags]));

    const payload = {
      title: title.trim(),
      slug: slug.trim() || slugify(title),
      subtitle: subtitle.trim(),
      category: category.trim(),
      status: status.trim(),
      year: year.trim(),
      role: role.trim(),
      featured,
      summary: summary.trim(),
      description: description.trim(),
      techStack: finalTags,
      metrics: metrics.filter((m) => m.label.trim() && m.value.trim()),
      images: images.filter((img) => img.url.trim()),
      links: links.filter((l) => l.label.trim() && l.url.trim()),
      videoUrl: videoUrl.trim(),
      pdfUrl: pdfUrl.trim(),
      pdfLabel: pdfLabel.trim() || "Download Technical PDF",
    };

    try {
      const endpoint = isEdit && initialProject ? `/api/projects/${initialProject.id}` : "/api/projects";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        project?: Project;
        error?: string;
        issues?: { path: string; message: string }[];
      };

      if (!res.ok || !data.project) {
        const detail = data.issues?.[0] ? ` (${data.issues[0].path}: ${data.issues[0].message})` : "";
        setError((data.error || "Could not save project.") + detail);
        return;
      }

      onSaved(data.project, isEdit);
    } catch {
      setError("Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-form-title"
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#04060A]/85 p-3 backdrop-blur-md sm:p-6"
    >
      <div className="my-4 w-full max-w-4xl rounded-2xl border border-white/[0.1] bg-[#0E121A] shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl border-b border-white/[0.08] bg-[#0E121A]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2 id="project-form-title" className="font-display text-xl font-bold text-white">
              {isEdit ? `Edit Project — ${initialProject?.title}` : "Add New Project"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Changes go live on the Projects page immediately after saving.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7 p-6">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              {error}
            </div>
          )}

          {/* Section 1: Core Info */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., Autonomous Drone Swarm Planner"
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="auto-generated-from-title"
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs text-cyan-300 placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="One-line technical headline shown under the title"
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 font-mono text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Your Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Lead ML & Robotics Engineer"
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              />
            </div>
          </div>

          {/* Featured toggle */}
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/[0.08] bg-[#090B10] px-4 py-3">
            <div>
              <div className="text-sm font-medium text-white">Feature on Home page</div>
              <div className="text-xs text-slate-500">
                Up to 3 featured projects are highlighted prominently on the homepage.
              </div>
            </div>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-cyan-400"
            />
          </label>

          {/* Descriptions */}
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Short Summary * <span className="text-slate-600">(Shown on project cards)</span>
              </label>
              <textarea
                required
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Concise 1–2 sentence overview of what you built and the result."
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Full Project Description *{" "}
                <span className="text-slate-600">
                  (Supports ## Headings, - bullet points, **bold**)
                </span>
              </label>
              <textarea
                required
                rows={7}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={`## Problem & Motivation\nDescribe the challenge...\n\n## Architecture & Approach\n- Key component 1\n- Key component 2\n\n## Results\nShare metrics and impact...`}
                className="w-full rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Tech Stack Tags
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagDraft}
                onChange={(e) => setTagDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Type tag(s) separated by commas, e.g. PyTorch, ROS 2, TensorRT"
                className="flex-1 rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={addTag}
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2 font-mono text-xs text-cyan-300 hover:bg-cyan-400/20"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>
            {techStack.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {techStack.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0E121A] px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => setTechStack((prev) => prev.filter((t) => t !== tag))}
                      aria-label={`Remove ${tag}`}
                      className="text-slate-500 hover:text-rose-300"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Images */}
          <div className="space-y-4 rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ImagePlus className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
                  Project Images ({images.length})
                </span>
              </div>

              {uploadEnabled && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-cyan-400/15 px-3 py-1.5 font-mono text-xs text-cyan-300 transition-colors hover:bg-cyan-400/25">
                  {uploadingKind === "images" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  <span>{uploadingKind === "images" ? "Uploading..." : "Upload Image(s)"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      void handleImageUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              )}
            </div>

            {/* Or paste URL */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <input
                type="text"
                value={imageUrlDraft}
                onChange={(e) => setImageUrlDraft(e.target.value)}
                placeholder="Or paste image URL (https://... or /images/...)"
                className="rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none sm:col-span-6"
              />
              <input
                type="text"
                value={imageCaptionDraft}
                onChange={(e) => setImageCaptionDraft(e.target.value)}
                placeholder="Optional caption"
                className="rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none sm:col-span-4"
              />
              <button
                type="button"
                onClick={addImageByUrl}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.08] sm:col-span-2"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add URL</span>
              </button>
            </div>

            {images.length > 0 && (
              <div className="space-y-2.5">
                {images.map((img, idx) => (
                  <div
                    key={`${img.url}-${idx}`}
                    className="flex flex-col gap-3 rounded-lg border border-white/[0.08] bg-[#0E121A] p-2.5 sm:flex-row sm:items-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={img.caption || `Preview ${idx + 1}`}
                      className="h-14 w-24 shrink-0 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="truncate font-mono text-[10px] text-slate-500">
                        {idx === 0 ? "COVER · " : ""}
                        {img.url}
                      </div>
                      <input
                        type="text"
                        value={img.caption || ""}
                        onChange={(e) =>
                          setImages((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, caption: e.target.value } : item
                            )
                          )
                        }
                        placeholder="Add image caption..."
                        className="w-full rounded border border-white/[0.08] bg-[#090B10] px-2.5 py-1 text-xs text-slate-200 placeholder:text-slate-600 focus:border-cyan-400/50 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove image"
                      className="self-end rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-300 sm:self-center"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PDF & Video */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* PDF Upload */}
            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    Downloadable PDF
                  </span>
                </div>
                {uploadEnabled && (
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-400/15 px-3 py-1 font-mono text-[11px] text-emerald-300 hover:bg-emerald-400/25">
                    {uploadingKind === "pdfs" ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Upload className="h-3 w-3" />
                    )}
                    <span>{uploadingKind === "pdfs" ? "Uploading..." : "Upload PDF"}</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        void handlePdfUpload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
              </div>

              <input
                type="text"
                value={pdfUrl}
                onChange={(e) => setPdfUrl(e.target.value)}
                placeholder="PDF URL or upload above"
                className="w-full rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
              <input
                type="text"
                value={pdfLabel}
                onChange={(e) => setPdfLabel(e.target.value)}
                placeholder="Button label, e.g., Download Paper (PDF)"
                className="w-full rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            {/* Video Embed */}
            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    Embedded Video
                  </span>
                </div>
                {uploadEnabled && (
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-cyan-400/15 px-3 py-1 font-mono text-[11px] text-cyan-300 hover:bg-cyan-400/25">
                    {uploadingKind === "videos" ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Upload className="h-3 w-3" />
                    )}
                    <span>{uploadingKind === "videos" ? "Uploading..." : "Upload MP4"}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="sr-only"
                      onChange={(e) => {
                        void handleVideoUpload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
              </div>

              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="YouTube, Vimeo, or direct .mp4 URL"
                className="w-full rounded-lg border border-white/10 bg-[#0E121A] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
              <p className="text-[11px] leading-relaxed text-slate-500">
                Paste any YouTube / youtu.be / Vimeo link and it will automatically embed as a
                responsive player.
              </p>
            </div>
          </div>

          {/* External Links & Key Metrics */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Links */}
            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    External Links
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLinks((prev) => [...prev, { label: "", url: "" }])}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:bg-white/10"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Link</span>
                </button>
              </div>
              {links.map((lnk, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={lnk.label}
                    onChange={(e) =>
                      setLinks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Label (e.g., GitHub)"
                    className="w-1/3 rounded-lg border border-white/10 bg-[#0E121A] px-2.5 py-1.5 text-xs text-white focus:border-cyan-400/60 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={lnk.url}
                    onChange={(e) =>
                      setLinks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, url: e.target.value } : item
                        )
                      )
                    }
                    placeholder="https://..."
                    className="flex-1 rounded-lg border border-white/10 bg-[#0E121A] px-2.5 py-1.5 text-xs text-white focus:border-cyan-400/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setLinks((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove link"
                    className="rounded-lg p-1.5 text-slate-500 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {links.length === 0 && (
                <p className="text-[11px] text-slate-600">
                  Add GitHub repos, live demos, arXiv papers, or documentation URLs.
                </p>
              )}
            </div>

            {/* Key Metrics */}
            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#090B10]/70 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
                  Benchmark Metrics (Optional)
                </span>
                <button
                  type="button"
                  onClick={() => setMetrics((prev) => [...prev, { label: "", value: "" }])}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:bg-white/10"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Metric</span>
                </button>
              </div>
              {metrics.map((m, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) =>
                      setMetrics((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Metric (e.g., Latency)"
                    className="flex-1 rounded-lg border border-white/10 bg-[#0E121A] px-2.5 py-1.5 text-xs text-white focus:border-cyan-400/60 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) =>
                      setMetrics((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, value: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Value (e.g., 24 ms)"
                    className="w-28 rounded-lg border border-white/10 bg-[#0E121A] px-2.5 py-1.5 font-mono text-xs text-cyan-300 focus:border-cyan-400/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setMetrics((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove metric"
                    className="rounded-lg p-1.5 text-slate-500 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {metrics.length === 0 && (
                <p className="text-[11px] text-slate-600">
                  Highlight numbers like Dice Score, FPS, Power Draw, or Success Rate.
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.08]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || Boolean(uploadingKind)}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-[#061018] transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{saving ? "Saving..." : isEdit ? "Save Changes" : "Publish Project"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
