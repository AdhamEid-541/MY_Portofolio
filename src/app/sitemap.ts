import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.siteUrl}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.siteUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.siteUrl}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.siteUrl}/credentials`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  try {
    const projects = await listProjects();
    const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
      url: `${SITE.siteUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt || p.createdAt),
      changeFrequency: "monthly",
      priority: 0.8,
    }));
    return [...staticRoutes, ...projectRoutes];
  } catch {
    return staticRoutes;
  }
}
