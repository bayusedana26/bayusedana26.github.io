"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { NdaPreviewModal } from "@/components/ui/NdaPreviewModal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export interface WorkProps {
  projects: Project[];
}

type FilterOption = "All" | ProjectCategory;
type AccessFilter = "all" | "public" | "nda";

export function Work({ projects }: WorkProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [ndaProject, setNdaProject] = useState<Project | null>(null);
  const ndaTriggerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo<FilterOption[]>(() => {
    const present = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...present];
  }, [projects]);

  const publicCount = useMemo(
    () => projects.filter((p) => !p.confidential).length,
    [projects]
  );
  const ndaCount = useMemo(
    () => projects.filter((p) => Boolean(p.confidential)).length,
    [projects]
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const matchesAccess =
        accessFilter === "all" ||
        (accessFilter === "public" && !project.confidential) ||
        (accessFilter === "nda" && Boolean(project.confidential));
      return matchesCategory && matchesAccess;
    });
  }, [projects, activeCategory, accessFilter]);

  const openNdaModal = (project: Project, trigger: HTMLElement) => {
    ndaTriggerRef.current = trigger;
    setNdaProject(project);
  };

  const resetFilters = () => {
    setActiveCategory("All");
    setAccessFilter("all");
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-x-clip py-16 sm:py-24 lg:py-28 bg-[#ECF3FB] bg-[radial-gradient(ellipse_55%_45%_at_88%_10%,rgba(22,165,245,0.12),transparent_62%),radial-gradient(ellipse_50%_45%_at_6%_88%,rgba(8,102,198,0.08),transparent_62%)] border-y border-slate-200/90"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_90%_80%_at_50%_18%,black_16%,transparent_85%)]"
      />
      <span id="projects" className="sr-only" aria-hidden="true" />
      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <Reveal>
            <SectionHeading
              headingId="work-heading"
              eyebrow="Selected Work"
              title="Things I've built & explored."
              uppercaseTitle
              intro="Web apps, Python ML notebooks, BI dashboards, player guides, and AI workshops."
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:max-w-sm space-y-2">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-emerald-600"
                />
                <span>Public ({publicCount})</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-red-50 border border-red-200 px-2.5 py-1 text-red-700">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-red-600"
                />
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>NDA Cover Only ({ndaCount})</span>
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Projects under NDA show cover previews only; public work opens directly.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-md border text-sm font-medium transition-colors",
                    isSelected
                      ? "text-white border-brand-navy"
                      : "bg-white text-brand-navy border-slate-300 hover:border-brand-navy"
                  )}
                >
                  {isSelected && (
                    <m.span
                      layoutId="work-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[5px] bg-brand-navy"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={cn(
                      "relative z-10 text-xs tabular-nums",
                      isSelected ? "text-slate-300" : "text-slate-500"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter projects by access level"
            className="inline-flex items-center shrink-0 rounded-md border border-slate-300 bg-white p-1 self-start lg:self-auto"
          >
            {(
              [
                { key: "all", label: "All Access" },
                { key: "public", label: "Public Only", dot: "bg-emerald-600" },
                { key: "nda", label: "NDA", dot: "bg-red-600" },
              ] as const
            ).map((opt) => {
              const isSelected = accessFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setAccessFilter(opt.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded text-xs sm:text-sm font-medium whitespace-nowrap transition-colors",
                    isSelected
                      ? opt.key === "nda"
                        ? "bg-red-50 text-red-700 border border-red-200"
                        : opt.key === "public"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-brand-navy text-white border border-brand-navy"
                      : "text-slate-600 hover:text-brand-navy border border-transparent"
                  )}
                >
                  {"dot" in opt && (
                    <span
                      aria-hidden="true"
                      className={cn("w-2 h-2 rounded-full shrink-0", opt.dot)}
                    />
                  )}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isFeatured =
                  index === 0 &&
                  activeCategory === "All" &&
                  accessFilter === "all" &&
                  filteredProjects.length > 2;
                return (
                  <m.div
                    key={project.id}
                    layout={!prefersReducedMotion}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      isFeatured && "md:col-span-2 lg:col-span-3"
                    )}
                  >
                    <ProjectCard
                      project={project}
                      featured={isFeatured}
                      onPreviewNda={openNdaModal}
                    />
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div
            role="status"
            className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4"
          >
            <p className="font-display text-lg font-bold text-brand-navy">
              No projects match the current filter combination
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              There are no{" "}
              {accessFilter === "nda"
                ? "NDA-restricted"
                : accessFilter === "public"
                  ? "public"
                  : ""}{" "}
              projects in &ldquo;{activeCategory}&rdquo;. Reset filters to browse all work.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>

      <NdaPreviewModal
        project={ndaProject}
        onClose={() => setNdaProject(null)}
        returnFocusTo={ndaTriggerRef.current}
      />
    </section>
  );
}
