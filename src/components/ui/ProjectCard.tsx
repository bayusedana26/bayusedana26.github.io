import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Eye, FileText, Lock } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onPreviewNda?: (project: Project, trigger: HTMLElement) => void;
}

export function ProjectCard({
  project,
  featured = false,
  onPreviewNda,
}: ProjectCardProps) {
  const visibleTags = project.tags.slice(0, 4);
  const isNda = Boolean(project.confidential);

  return (
    <article
      className={cn(
        "group h-full flex flex-col rounded-xl bg-white border shadow-xs overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-navy/[0.06]",
        isNda
          ? "border-slate-200/90 hover:border-red-300"
          : "border-slate-200/90 hover:border-brand-royal/50",
        featured && "lg:grid lg:grid-cols-12"
      )}
    >
      <div
        className={cn(
          "bg-slate-100/90 p-3 sm:p-4 flex items-center justify-center",
          featured
            ? "lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200/80"
            : "border-b border-slate-200/80"
        )}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-lg border border-slate-200/90 bg-white",
            featured ? "aspect-[16/10]" : "aspect-[16/10]"
          )}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt ?? project.title}
            width={project.image.width}
            height={project.image.height}
            sizes={
              featured
                ? "(min-width: 1024px) 58vw, 100vw"
                : "(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
            }
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div
        className={cn(
          "flex-1 flex flex-col p-5 sm:p-6",
          featured && "lg:col-span-5 lg:p-7 xl:p-8 justify-between"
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
              "font-display font-bold tracking-tight text-brand-navy mt-3 leading-snug",
              featured ? "text-xl sm:text-2xl" : "text-lg sm:text-[1.18rem]"
            )}
          >
            {project.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            {project.description}
          </p>

          <ul
            aria-label="Technologies used"
            className="flex flex-wrap gap-1.5 mt-4"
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

        <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2.5">
          {project.caseStudy && (
            <Link
              href={`/work/${project.id}`}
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
              aria-label={`${project.linkLabel ?? "Open project"}: ${project.title}`}
              className={cn(
                "inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                project.caseStudy
                  ? "border border-brand-navy/60 text-brand-navy bg-white hover:border-brand-navy hover:bg-slate-50"
                  : "bg-brand-paper border border-slate-300 text-brand-navy hover:border-brand-navy hover:bg-white"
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
      </div>
    </article>
  );
}
