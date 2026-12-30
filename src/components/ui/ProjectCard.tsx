"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Lock,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { trackEvent } from "@/lib/analytics";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onPreviewNda?: (project: Project, trigger: HTMLElement) => void;
  index?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
}

function getDisplayHost(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function ProjectCard({
  project,
  featured = false,
  onPreviewNda,
  index,
  total,
  onPrev,
  onNext,
}: ProjectCardProps) {
  const visibleTags = project.tags.slice(0, featured ? 5 : 4);
  const isNda = Boolean(project.confidential);
  const isNotebook = project.typeLabel === "Open Notebook";
  const displayHost = getDisplayHost(project.projectUrl);

  const counterLabel =
    typeof index === "number" && typeof total === "number"
      ? `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`
      : null;

  return (
    <article
      className={cn(
        "group h-full flex flex-col rounded-xl bg-white border shadow-sm overflow-hidden transition-all duration-300",
        isNda ? "border-red-200/90" : "border-slate-200/90",
        featured && "lg:grid lg:grid-cols-12"
      )}
    >
      <div
        className={cn(
          "bg-[#F1F5FA] p-3.5 sm:p-5 flex flex-col justify-center",
          featured
            ? "lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200/90"
            : "border-b border-slate-200/90"
        )}
      >
        <div
          className={cn(
            "w-full overflow-hidden rounded-lg border bg-white shadow-xs",
            isNda ? "border-red-200/90" : "border-slate-200/90"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between gap-3 px-3 py-2 border-b text-[11px] font-medium",
              isNda
                ? "bg-red-50/80 border-red-200/80 text-red-700"
                : isNotebook
                  ? "bg-brand-navy text-slate-200 border-brand-navy"
                  : "bg-slate-50 border-slate-200/80 text-slate-600"
            )}
          >
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span
                className={cn(
                  "w-2.5 h-2.5 rounded-full",
                  isNda
                    ? "bg-red-300"
                    : isNotebook
                      ? "bg-white/25"
                      : "bg-slate-300"
                )}
              />
              <span
                className={cn(
                  "w-2.5 h-2.5 rounded-full",
                  isNda
                    ? "bg-red-200"
                    : isNotebook
                      ? "bg-white/25"
                      : "bg-slate-300"
                )}
              />
              <span
                className={cn(
                  "w-2.5 h-2.5 rounded-full",
                  isNda
                    ? "bg-red-200"
                    : isNotebook
                      ? "bg-brand-electric/80"
                      : "bg-slate-300"
                )}
              />
            </div>

            <div className="min-w-0 flex items-center gap-1.5 truncate">
              {isNda ? (
                <>
                  <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">Confidential · Cover Preview Only</span>
                </>
              ) : isNotebook ? (
                <>
                  <Code2 className="w-3.5 h-3.5 text-brand-electric shrink-0" aria-hidden="true" />
                  <span className="truncate">Python Notebook · Google Colab</span>
                </>
              ) : (
                <>
                  <Globe className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {displayHost ?? project.typeLabel}
                  </span>
                </>
              )}
            </div>

            <span
              className={cn(
                "hidden sm:inline-flex shrink-0 text-[10px] font-semibold uppercase tracking-[0.08em]",
                isNda
                  ? "text-red-700"
                  : isNotebook
                    ? "text-brand-electric"
                    : "text-brand-royal"
              )}
            >
              {project.status ?? project.typeLabel}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <Image
              src={project.image.src}
              alt={project.image.alt ?? project.title}
              width={project.image.width}
              height={project.image.height}
              priority={featured && index === 0}
              sizes={
                featured
                  ? "(min-width: 1024px) 58vw, 100vw"
                  : "(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
              }
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {isNda && onPreviewNda && (
              <button
                type="button"
                onClick={(event) => onPreviewNda(project, event.currentTarget)}
                aria-label={`Inspect NDA cover for ${project.title}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 min-h-11 rounded-md bg-brand-navy/90 px-3.5 py-2 text-xs font-medium text-white shadow-sm hover:bg-brand-royal transition-colors"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect cover</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "flex-1 flex flex-col justify-between p-5 sm:p-6",
          featured && "lg:col-span-5 lg:p-7 xl:p-8"
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-display font-semibold uppercase tracking-[0.1em] text-brand-royal">
              {project.category}
            </span>

            {isNda ? (
              <span className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-red-600 shrink-0"
                />
                <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>NDA · Cover Only</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                />
                <span>Public · {project.typeLabel}</span>
              </span>
            )}
          </div>

          <h3
            className={cn(
              "font-display font-bold tracking-tight text-brand-navy mt-3.5 leading-snug",
              featured ? "text-xl sm:text-2xl lg:text-[1.6rem]" : "text-lg sm:text-[1.18rem]"
            )}
          >
            {project.title}
          </h3>

          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2.5">
            {project.description}
          </p>

          <ul
            aria-label="Technologies used"
            className="flex flex-wrap gap-1.5 mt-5"
          >
            {visibleTags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-slate-200 bg-brand-paper px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.caseStudy && (
              <Link
                href={`/work/${project.id}`}
                onClick={() =>
                  trackEvent("project_open", {
                    project_id: project.id,
                    project_title: project.title,
                    category: project.category,
                    action: "case_study",
                    source: "spotlight",
                  })
                }
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Read case study</span>
              </Link>
            )}

            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("project_open", {
                    project_id: project.id,
                    project_title: project.title,
                    category: project.category,
                    action: "live_url",
                    source: "spotlight",
                  })
                }
                aria-label={`${project.linkLabel ?? "Open project"}: ${project.title}`}
                className={cn(
                  "inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  project.caseStudy
                    ? "border border-brand-navy/60 text-brand-navy bg-white hover:border-brand-navy hover:bg-slate-50"
                    : "bg-brand-navy text-white hover:bg-brand-royal"
                )}
              >
                <span>{project.linkLabel ?? "Open project"}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("project_open", {
                    project_id: project.id,
                    project_title: project.title,
                    category: project.category,
                    action: "github",
                    source: "spotlight",
                  })
                }
                aria-label={`View source code on GitHub: ${project.title}`}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md border border-slate-300 text-brand-navy text-sm font-medium hover:border-brand-navy transition-colors"
              >
                <BrandIcon name="github" size={16} className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}

            {isNda && !project.projectUrl && !project.caseStudy && (
              <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
                {onPreviewNda ? (
                  <button
                    type="button"
                    onClick={(event) => onPreviewNda(project, event.currentTarget)}
                    aria-label={`Preview NDA cover: ${project.title}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md border border-red-200 bg-red-50 text-red-700 text-sm font-medium hover:bg-red-100 hover:border-red-300 transition-colors"
                  >
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Preview Cover</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-red-700">
                    <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>NDA Restricted</span>
                  </span>
                )}

                <span className="text-xs font-medium text-slate-600">
                  Full deck under NDA
                </span>
              </div>
            )}
          </div>

          {counterLabel && total && total > 1 && onPrev && onNext && (
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-600">
              <span className="font-display font-semibold tabular-nums text-brand-navy">
                Spotlight {counterLabel}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project in spotlight"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project in spotlight"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
