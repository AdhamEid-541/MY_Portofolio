"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Project } from "@/types/project";
import { ProjectCard } from "@/components/ProjectCard";
import { cn } from "@/lib/utils";

interface ProjectsBrowserProps {
  projects: Project[];
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.category,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, selectedCategory, query]);

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0E121A]/80 p-4 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter</span>
          </span>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-xs transition-all",
                  active
                    ? "bg-cyan-400 font-semibold text-[#061018] shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                    : "border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-100"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tags..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-white/[0.1] bg-[#090B10] py-2 pl-9 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-5 flex items-center justify-between font-mono text-xs text-slate-500">
        <span>
          Showing <strong className="text-slate-200">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "project" : "projects"}
          {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
        </span>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#0E121A]/50 px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-slate-200">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search query or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 inline-flex items-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 font-mono text-xs text-cyan-300 transition-colors hover:bg-cyan-400/20"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
