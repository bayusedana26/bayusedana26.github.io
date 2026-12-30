"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { NdaPreviewModal } from "@/components/ui/NdaPreviewModal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { trackEvent } from "@/lib/analytics";
import { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export interface WorkProps {
  projects: Project[];
}

type FilterOption = "All" | ProjectCategory;
type AccessFilter = "all" | "public" | "nda";

const CATEGORY_SHORT_LABEL: Record<FilterOption, string> = {
  All: "All",
  "Software Development": "Software",
  "AI Applications": "AI & ML",
  "Data Analytics": "Data & BI",
  Automation: "Automation",
  "Technical Solutions": "Tech Solutions",
  "Digital Products": "Digital Products",
};

export function Work({ projects }: WorkProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");
  const [ndaProject, setNdaProject] = useState<Project | null>(null);
  const ndaTriggerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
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

  const activeIndex = useMemo(() => {
    if (filteredProjects.length === 0) return -1;
    const found = filteredProjects.findIndex((p) => p.id === selectedId);
    return found >= 0 ? found : 0;
  }, [filteredProjects, selectedId]);

  const activeProject =
    activeIndex >= 0 ? filteredProjects[activeIndex] : undefined;

  const openNdaModal = (project: Project, trigger: HTMLElement) => {
    trackEvent("project_open", {
      project_id: project.id,
      project_title: project.title,
      category: project.category,
      action: "nda_preview",
      source: "spotlight",
    });
    ndaTriggerRef.current = trigger;
    setNdaProject(project);
  };

  const resetFilters = () => {
    trackEvent("project_filter", { filter_type: "reset", value: "all" });
    setActiveCategory("All");
    setAccessFilter("all");
    if (projects[0]) setSelectedId(projects[0].id);
  };

  const selectFromShelf = (project: Project) => {
    setSelectedId(project.id);
    trackEvent("project_select", {
      project_id: project.id,
      project_title: project.title,
      access: project.confidential ? "nda" : "public",
      method: "shelf",
    });
    if (stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight * 0.55) {
        stageRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "nearest",
        });
      }
    }
  };

  const handlePrev = () => {
    if (filteredProjects.length <= 1) return;
    const prevIdx =
      (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
    const nextProject = filteredProjects[prevIdx];
    setSelectedId(nextProject.id);
    trackEvent("project_select", {
      project_id: nextProject.id,
      project_title: nextProject.title,
      access: nextProject.confidential ? "nda" : "public",
      method: "prev",
    });
  };

  const handleNext = () => {
    if (filteredProjects.length <= 1) return;
    const nextIdx = (activeIndex + 1) % filteredProjects.length;
    const nextProject = filteredProjects[nextIdx];
    setSelectedId(nextProject.id);
    trackEvent("project_select", {
      project_id: nextProject.id,
      project_title: nextProject.title,
      access: nextProject.confidential ? "nda" : "public",
      method: "next",
    });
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
              Select any project on the shelf to inspect it in the spotlight stage.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-9 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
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
                  aria-label={`Filter by ${category} (${count})`}
                  onClick={() => {
                    setActiveCategory(category);
                    trackEvent("project_filter", {
                      filter_type: "category",
                      value: category,
                    });
                  }}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded-md border text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors",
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
                  <span className="relative z-10">
                    {CATEGORY_SHORT_LABEL[category] ?? category}
                  </span>
                  <span
                    className={cn(
                      "relative z-10 text-[11px] tabular-nums",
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
                { key: "public", label: "Public", dot: "bg-emerald-600" },
                { key: "nda", label: "NDA", dot: "bg-red-600" },
              ] as const
            ).map((opt) => {
              const isSelected = accessFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setAccessFilter(opt.key);
                    trackEvent("project_filter", {
                      filter_type: "access",
                      value: opt.key,
                    });
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors",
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

        {activeProject ? (
          <div className="mt-7 space-y-6">
            <div ref={stageRef} className="scroll-mt-24">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard
                    project={activeProject}
                    featured
                    index={activeIndex}
                    total={filteredProjects.length}
                    onPrev={handlePrev}
                    onNext={handleNext}
                    onPreviewNda={openNdaModal}
                  />
                </m.div>
              </AnimatePresence>
            </div>

            {filteredProjects.length > 1 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-navy">
                    Project Shelf ({filteredProjects.length})
                  </p>
                  <p className="text-xs text-slate-600">
                    Click any card to switch spotlight
                  </p>
                </div>

                <ul
                  aria-label="Selectable project shelf"
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
                >
                  {filteredProjects.map((project, idx) => {
                    const isSelected = project.id === activeProject.id;
                    const isNda = Boolean(project.confidential);

                    return (
                      <li key={project.id} className="h-full">
                        <button
                          type="button"
                          onClick={() => selectFromShelf(project)}
                          aria-pressed={isSelected}
                          aria-label={`Spotlight ${project.title}`}
                          className={cn(
                            "group relative h-full w-full text-left flex flex-col rounded-lg bg-white border overflow-hidden transition-all duration-200",
                            isSelected
                              ? isNda
                                ? "border-red-500 ring-2 ring-red-500/20 shadow-md -translate-y-0.5"
                                : "border-brand-royal ring-2 ring-brand-royal/20 shadow-md -translate-y-0.5"
                              : "border-slate-200/90 shadow-2xs hover:border-brand-navy/50 hover:-translate-y-0.5 hover:shadow-sm"
                          )}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                            <Image
                              src={project.image.src}
                              alt={project.image.alt ?? project.title}
                              width={project.image.width}
                              height={project.image.height}
                              sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
                              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                            />

                            <span
                              className={cn(
                                "absolute top-1.5 left-1.5 rounded px-1.5 py-0.5 text-[10px] font-display font-bold tabular-nums",
                                isSelected
                                  ? "bg-brand-navy text-white"
                                  : "bg-white/90 text-brand-navy border border-slate-200/80"
                              )}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>

                            <span
                              title={isNda ? "NDA Cover Only" : `Public · ${project.typeLabel}`}
                              className={cn(
                                "absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold",
                                isNda
                                  ? "bg-red-50/95 text-red-700 border border-red-200"
                                  : "bg-emerald-50/95 text-emerald-700 border border-emerald-200"
                              )}
                            >
                              {isNda ? (
                                <>
                                  <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                                  <span>NDA</span>
                                </>
                              ) : (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-emerald-600"
                                  />
                                  <span>Public</span>
                                </>
                              )}
                            </span>
                          </div>

                          <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1.5">
                            <p className="font-display text-xs font-bold text-brand-navy leading-snug line-clamp-2">
                              {project.title}
                            </p>
                            <div className="flex items-center justify-between gap-1 text-[11px]">
                              <span className="text-slate-600 truncate">
                                {project.typeLabel}
                              </span>
                              {isSelected && (
                                <span className="font-semibold text-brand-royal shrink-0">
                                  Viewing
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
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
