import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, FileText, Lock } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const visibleTags = project.tags.slice(0, 4);

  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl bg-white border border-slate-200 overflow-hidden transition-colors duration-200 hover:border-brand-navy/40",
        featured && "md:col-span-2 lg:col-span-2"
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-slate-100 border-b border-slate-200",
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt ?? project.title}
          width={project.image.width}
          height={project.image.height}
          sizes={
            featured
              ? "(min-width: 1024px) 64vw, 100vw"
              : "(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
          }
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex-1 flex flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-display font-semibold uppercase tracking-[0.1em] text-brand-royal">
            {project.category}
          </span>
          {project.status && (
            <span className="font-medium text-slate-600">{project.status}</span>
          )}
        </div>

        <h3
          className={cn(
            "font-display font-bold tracking-tight text-brand-navy mt-2.5 leading-snug",
            featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          )}
        >
          {project.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2.5 flex-1">
          {project.description}
        </p>

        <ul
          aria-label="Technologies used"
          className="flex flex-wrap gap-2 mt-5"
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

        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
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

          {project.confidential && !project.projectUrl && !project.caseStudy && (
            <span className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-slate-600">
              <Lock className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span>{project.status ?? "Confidential: cover page only"}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
