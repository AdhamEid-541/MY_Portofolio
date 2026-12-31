import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { neon } from "@neondatabase/serverless";
import { SEED_PROJECTS } from "@/data/seed-projects";
import type { Project, ProjectInput } from "@/types/project";
import { slugify } from "@/lib/utils";

/**
 * Dual-mode Project Repository:
 * 1. Production (Vercel): Uses Neon Postgres whenever DATABASE_URL is set.
 *    The schema is auto-created and seeded with sample projects on first access
 *    — no manual SQL migrations needed.
 * 2. Local Development: Persists edits to `.data/projects.json` so you can test
 *    Add / Edit / Delete right away before provisioning a cloud database.
 * 3. Unconfigured Vercel Preview: Falls back read-only to SEED_PROJECTS so public
 *    pages never crash before DATABASE_URL is connected.
 */

export type StorageBackend = "postgres" | "local-file" | "read-only-seed";

const DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DB_PATH = path.join(DATA_DIR, "projects.json");

export function getDatabaseBackend(): StorageBackend {
  if (process.env.DATABASE_URL) return "postgres";
  if (process.env.VERCEL === "1") return "read-only-seed";
  return "local-file";
}

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured.");
  }
  return neon(url);
}

// Guard so CREATE TABLE + initial seed runs once per serverless cold start
let pgInitialized = false;

async function ensurePostgresSchema(): Promise<void> {
  if (pgInitialized) return;
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Completed',
      year TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Lead Engineer',
      featured BOOLEAN NOT NULL DEFAULT false,
      summary TEXT NOT NULL,
      description TEXT NOT NULL,
      tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
      metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
      images JSONB NOT NULL DEFAULT '[]'::jsonb,
      links JSONB NOT NULL DEFAULT '[]'::jsonb,
      video_url TEXT NOT NULL DEFAULT '',
      pdf_url TEXT NOT NULL DEFAULT '',
      pdf_label TEXT NOT NULL DEFAULT 'Download Technical PDF',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  // Auto-seed sample projects ONLY if the table is completely empty
  const countRows = await sql`SELECT COUNT(*)::int AS count FROM projects`;
  const count = Number((countRows[0] as { count: number } | undefined)?.count ?? 0);

  if (count === 0) {
    for (const p of SEED_PROJECTS) {
      await sql`
        INSERT INTO projects (
          id, slug, title, subtitle, category, status, year, role, featured,
          summary, description, tech_stack, metrics, images, links,
          video_url, pdf_url, pdf_label, created_at, updated_at
        ) VALUES (
          ${p.id},
          ${p.slug},
          ${p.title},
          ${p.subtitle},
          ${p.category},
          ${p.status},
          ${p.year},
          ${p.role},
          ${p.featured},
          ${p.summary},
          ${p.description},
          ${JSON.stringify(p.techStack)}::jsonb,
          ${JSON.stringify(p.metrics)}::jsonb,
          ${JSON.stringify(p.images)}::jsonb,
          ${JSON.stringify(p.links)}::jsonb,
          ${p.videoUrl},
          ${p.pdfUrl},
          ${p.pdfLabel},
          ${p.createdAt},
          ${p.updatedAt}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  pgInitialized = true;
}

interface PgProjectRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  year: string;
  role: string;
  featured: boolean;
  summary: string;
  description: string;
  tech_stack: string[];
  metrics: { label: string; value: string }[];
  images: { url: string; caption?: string }[];
  links: { label: string; url: string }[];
  video_url: string;
  pdf_url: string;
  pdf_label: string;
  created_at: string | Date;
  updated_at: string | Date;
}

function rowToProject(r: PgProjectRow): Project {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle || "",
    category: r.category,
    status: r.status || "Completed",
    year: r.year,
    role: r.role || "Lead Engineer",
    featured: Boolean(r.featured),
    summary: r.summary,
    description: r.description,
    techStack: Array.isArray(r.tech_stack) ? r.tech_stack : [],
    metrics: Array.isArray(r.metrics) ? r.metrics : [],
    images: Array.isArray(r.images) ? r.images : [],
    links: Array.isArray(r.links) ? r.links : [],
    videoUrl: r.video_url || "",
    pdfUrl: r.pdf_url || "",
    pdfLabel: r.pdf_label || "Download Technical PDF",
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    updatedAt: r.updated_at instanceof Date ? r.updated_at.toISOString() : String(r.updated_at),
  };
}

// Local dev JSON file helpers
async function readLocalProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Project[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(SEED_PROJECTS, null, 2), "utf8");
    return [...SEED_PROJECTS];
  }
}

async function writeLocalProjects(projects: Project[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(projects, null, 2), "utf8");
}

function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

function ensureUniqueSlug(desired: string, existing: Project[], excludeId?: string): string {
  const base = slugify(desired) || `project-${Date.now()}`;
  const taken = new Set(existing.filter((p) => p.id !== excludeId).map((p) => p.slug));
  if (!taken.has(base)) return base;
  let i = 2;
  while (taken.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

// ---------------------------------------------------------------------------
// Public CRUD API
// ---------------------------------------------------------------------------

export async function listProjects(): Promise<Project[]> {
  const backend = getDatabaseBackend();

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT * FROM projects
      ORDER BY featured DESC, created_at DESC
    `;
    return (rows as PgProjectRow[]).map(rowToProject);
  }

  if (backend === "read-only-seed") {
    return sortProjects(SEED_PROJECTS);
  }

  return sortProjects(await readLocalProjects());
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const all = await listProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const backend = getDatabaseBackend();

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    const rows = await sql`SELECT * FROM projects WHERE slug = ${slug} LIMIT 1`;
    const row = rows[0] as PgProjectRow | undefined;
    return row ? rowToProject(row) : null;
  }

  const all = await listProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getProjectById(id: string): Promise<Project | null> {
  const backend = getDatabaseBackend();

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    const rows = await sql`SELECT * FROM projects WHERE id = ${id} LIMIT 1`;
    const row = rows[0] as PgProjectRow | undefined;
    return row ? rowToProject(row) : null;
  }

  const all = await listProjects();
  return all.find((p) => p.id === id) ?? null;
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const backend = getDatabaseBackend();
  if (backend === "read-only-seed") {
    throw new Error(
      "Database not connected. Add a Neon Postgres database in Vercel Storage to set DATABASE_URL."
    );
  }

  const existing = await listProjects();
  const slug = ensureUniqueSlug(input.slug || input.title, existing);
  const now = new Date().toISOString();
  const project: Project = {
    id: `proj_${crypto.randomUUID()}`,
    slug,
    title: input.title,
    subtitle: input.subtitle || "",
    category: input.category,
    status: input.status || "Completed",
    year: input.year || String(new Date().getFullYear()),
    role: input.role || "Lead Engineer",
    featured: Boolean(input.featured),
    summary: input.summary,
    description: input.description,
    techStack: input.techStack,
    metrics: input.metrics || [],
    images: input.images || [],
    links: input.links || [],
    videoUrl: input.videoUrl || "",
    pdfUrl: input.pdfUrl || "",
    pdfLabel: input.pdfLabel || "Download Technical PDF",
    createdAt: now,
    updatedAt: now,
  };

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    await sql`
      INSERT INTO projects (
        id, slug, title, subtitle, category, status, year, role, featured,
        summary, description, tech_stack, metrics, images, links,
        video_url, pdf_url, pdf_label, created_at, updated_at
      ) VALUES (
        ${project.id},
        ${project.slug},
        ${project.title},
        ${project.subtitle},
        ${project.category},
        ${project.status},
        ${project.year},
        ${project.role},
        ${project.featured},
        ${project.summary},
        ${project.description},
        ${JSON.stringify(project.techStack)}::jsonb,
        ${JSON.stringify(project.metrics)}::jsonb,
        ${JSON.stringify(project.images)}::jsonb,
        ${JSON.stringify(project.links)}::jsonb,
        ${project.videoUrl},
        ${project.pdfUrl},
        ${project.pdfLabel},
        ${project.createdAt},
        ${project.updatedAt}
      )
    `;
    return project;
  }

  const next = [project, ...existing];
  await writeLocalProjects(next);
  return project;
}

export async function updateProject(id: string, input: ProjectInput): Promise<Project | null> {
  const backend = getDatabaseBackend();
  if (backend === "read-only-seed") {
    throw new Error(
      "Database not connected. Add a Neon Postgres database in Vercel Storage to set DATABASE_URL."
    );
  }

  const existing = await listProjects();
  const current = existing.find((p) => p.id === id);
  if (!current) return null;

  const slug = ensureUniqueSlug(input.slug || input.title, existing, id);
  const updated: Project = {
    ...current,
    slug,
    title: input.title,
    subtitle: input.subtitle || "",
    category: input.category,
    status: input.status || "Completed",
    year: input.year || current.year,
    role: input.role || "Lead Engineer",
    featured: Boolean(input.featured),
    summary: input.summary,
    description: input.description,
    techStack: input.techStack,
    metrics: input.metrics || [],
    images: input.images || [],
    links: input.links || [],
    videoUrl: input.videoUrl || "",
    pdfUrl: input.pdfUrl || "",
    pdfLabel: input.pdfLabel || "Download Technical PDF",
    updatedAt: new Date().toISOString(),
  };

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    await sql`
      UPDATE projects SET
        slug = ${updated.slug},
        title = ${updated.title},
        subtitle = ${updated.subtitle},
        category = ${updated.category},
        status = ${updated.status},
        year = ${updated.year},
        role = ${updated.role},
        featured = ${updated.featured},
        summary = ${updated.summary},
        description = ${updated.description},
        tech_stack = ${JSON.stringify(updated.techStack)}::jsonb,
        metrics = ${JSON.stringify(updated.metrics)}::jsonb,
        images = ${JSON.stringify(updated.images)}::jsonb,
        links = ${JSON.stringify(updated.links)}::jsonb,
        video_url = ${updated.videoUrl},
        pdf_url = ${updated.pdfUrl},
        pdf_label = ${updated.pdfLabel},
        updated_at = ${updated.updatedAt}
      WHERE id = ${id}
    `;
    return updated;
  }

  const next = existing.map((p) => (p.id === id ? updated : p));
  await writeLocalProjects(next);
  return updated;
}

export async function deleteProject(id: string): Promise<boolean> {
  const backend = getDatabaseBackend();
  if (backend === "read-only-seed") {
    throw new Error(
      "Database not connected. Add a Neon Postgres database in Vercel Storage to set DATABASE_URL."
    );
  }

  if (backend === "postgres") {
    await ensurePostgresSchema();
    const sql = getSql();
    const rows = await sql`DELETE FROM projects WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }

  const existing = await readLocalProjects();
  const next = existing.filter((p) => p.id !== id);
  if (next.length === existing.length) return false;
  await writeLocalProjects(next);
  return true;
}
