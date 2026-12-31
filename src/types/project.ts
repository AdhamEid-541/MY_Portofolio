import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "AI / ML",
  "Robotics",
  "Edge AI",
  "Computer Vision",
  "Embedded Systems",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_STATUSES = [
  "Completed",
  "In Progress",
  "Research Prototype",
  "Open Source",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectImage {
  url: string;
  caption?: string;
}

export interface Project {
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
  techStack: string[];
  metrics: ProjectMetric[];
  images: ProjectImage[];
  links: ProjectLink[];
  videoUrl: string;
  pdfUrl: string;
  pdfLabel: string;
  createdAt: string;
  updatedAt: string;
}

const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "URL must start with https://, http://, or /" }
  );

export const projectInputSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default(""),
  subtitle: z.string().trim().max(200).optional().default(""),
  category: z.string().trim().min(1, "Category is required").max(60),
  status: z.string().trim().min(1).max(40).optional().default("Completed"),
  year: z.string().trim().min(4).max(16).optional().default(String(new Date().getFullYear())),
  role: z.string().trim().max(120).optional().default("Lead Engineer"),
  featured: z.boolean().optional().default(false),
  summary: z.string().trim().min(10, "Please add a short summary (at least 10 characters)").max(400),
  description: z.string().trim().min(20, "Please provide a project description (at least 20 characters)").max(15000),
  techStack: z.array(z.string().trim().min(1).max(40)).max(24).default([]),
  metrics: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(40),
        value: z.string().trim().min(1).max(30),
      })
    )
    .max(6)
    .optional()
    .default([]),
  images: z
    .array(
      z.object({
        url: safeUrlSchema.refine((u) => u.length > 0, "Image URL cannot be empty"),
        caption: z.string().trim().max(160).optional().default(""),
      })
    )
    .max(12)
    .optional()
    .default([]),
  links: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(50),
        url: safeUrlSchema.refine((u) => u.length > 0, "Link URL cannot be empty"),
      })
    )
    .max(8)
    .optional()
    .default([]),
  videoUrl: safeUrlSchema.optional().default(""),
  pdfUrl: safeUrlSchema.optional().default(""),
  pdfLabel: z.string().trim().max(80).optional().default("Download Technical PDF"),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
