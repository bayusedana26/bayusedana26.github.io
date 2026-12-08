"use client";

import React, { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export interface WorkProps {
  projects: Project[];
}

type FilterOption = "All" | ProjectCategory;

export function Work({ projects }: WorkProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const categories = useMemo<FilterOption[]>(() => {
    const present = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...present];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <span id="projects" className="sr-only" aria-hidden="true" />
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <Reveal>
            <SectionHeading
              headingId="work-heading"
              eyebrow="Selected Work"
              title="Things I've built & explored."
              uppercaseTitle
              intro="Public web applications, Python machine learning notebooks, BI dashboards, documentation portals, and AI workshops."
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:max-w-xs">
            <p className="text-sm text-slate-600 leading-relaxed">
              Some client and in-house work is under NDA, so only public material is shown.
            </p>
          </Reveal>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-2.5"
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
                  "inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-md border text-sm font-medium transition-colors",
                  isSelected
                    ? "bg-brand-navy text-white border-brand-navy"
                    : "bg-white text-brand-navy border-slate-300 hover:border-brand-navy"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    isSelected ? "text-slate-300" : "text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0 && filteredProjects.length > 1}
              />
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4"
          >
            <p className="font-display text-lg font-bold text-brand-navy">
              No projects match &ldquo;{activeCategory}&rdquo;
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              There are currently no public projects listed in this category. Reset the filter to browse all available work.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
