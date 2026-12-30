import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { gaDataProps } from "@/lib/analytics";
import { getProjectBySlug, getProjects } from "@/lib/content";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjects()
    .filter((project) => Boolean(project.caseStudy))
    .map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found | Bayu Sedana" };
  }

  return {
    title: `${project.title} | Bayu Sedana`,
    description: project.description,
    alternates: {
      canonical: `/work/${project.id}`,
    },
    openGraph: {
      title: `${project.title} | Bayu Sedana`,
      description: project.description,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt ?? project.title,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  const { caseStudy } = project;
  const techList = caseStudy.technology ?? project.tags;
  const visuals = caseStudy.visuals ?? [project.image];

  const allCaseStudies = getProjects().filter((item) => Boolean(item.caseStudy));
  const currentIdx = allCaseStudies.findIndex((item) => item.id === project.id);
  const nextCaseStudy =
    allCaseStudies.length > 1
      ? allCaseStudies[(currentIdx + 1) % allCaseStudies.length]
      : null;

  const textSections = [
    { label: "Overview", keyName: "overview", content: caseStudy.overview },
    { label: "Problem", keyName: "problem", content: caseStudy.problem },
    { label: "Approach", keyName: "approach", content: caseStudy.approach },
    { label: "Solution", keyName: "solution", content: caseStudy.solution },
  ].filter(
    (section): section is { label: string; keyName: string; content: string } =>
      Boolean(section.content)
  );

  let sectionCounter = 0;
  const nextNumber = () => String(++sectionCounter).padStart(2, "0");

  const numberedTextSections = textSections.map((section) => ({
    ...section,
    number: nextNumber(),
  }));
  const techNumber = techList.length > 0 ? nextNumber() : null;
  const outcomeNumber = caseStudy.outcome ? nextNumber() : null;
  const visualsNumber = visuals.length > 0 ? nextNumber() : null;

  return (
    <article className="relative overflow-x-clip py-12 sm:py-16 lg:py-20 bg-brand-paper bg-[radial-gradient(ellipse_60%_30%_at_85%_4%,rgba(22,165,245,0.12),transparent_65%),radial-gradient(ellipse_45%_25%_at_8%_16%,rgba(8,102,198,0.07),transparent_62%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-0 h-[420px] bg-tech-grid [mask-image:radial-gradient(ellipse_85%_80%_at_50%_15%,black_20%,transparent_82%)]"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <Link
          href="/#work"
          {...gaDataProps("nav_click", {
            item: "work",
            location: "case_study_page",
          })}
          className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-brand-navy hover:text-brand-royal transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </Link>

        <header className="mt-6 pb-8 border-b border-slate-200 space-y-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-display font-semibold uppercase tracking-[0.14em] text-brand-royal">
              {project.category}
            </span>
            {project.status && (
              <span className="font-medium text-slate-600">{project.status}</span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-brand-navy">
            {project.title}
          </h1>

          <ul aria-label="Project tags" className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </li>
            ))}
          </ul>

          {project.projectUrl && (
            <div className="pt-1">
              <Button
                href={project.projectUrl}
                variant="primary"
                external
                {...gaDataProps("project_open", {
                  project_id: project.id,
                  project_title: project.title,
                  category: project.category,
                  action: "live_url",
                  source: "case_study_page",
                })}
              >
                <span>{project.linkLabel ?? "Open project"}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </header>

        <div className="mt-10 space-y-10">
          {numberedTextSections.map((section) => (
            <section
              key={section.label}
              aria-labelledby={`cs-${section.keyName}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-display text-xs font-bold tracking-wider text-brand-royal">
                  {section.number}
                </span>
                <h2
                  id={`cs-${section.keyName}`}
                  className="font-display text-lg sm:text-xl font-bold text-brand-navy"
                >
                  {section.label}
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-slate-700 leading-relaxed">
                  {section.content}
                </p>
              </div>
            </section>
          ))}

          {techNumber && (
            <section
              aria-labelledby="cs-technology"
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 pt-2"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-display text-xs font-bold tracking-wider text-brand-royal">
                  {techNumber}
                </span>
                <h2
                  id="cs-technology"
                  className="font-display text-lg sm:text-xl font-bold text-brand-navy"
                >
                  Technology
                </h2>
              </div>
              <div className="md:col-span-8">
                <ul className="flex flex-wrap gap-2.5">
                  {techList.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-brand-navy"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {outcomeNumber && caseStudy.outcome && (
            <section
              aria-labelledby="cs-outcome"
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 pt-2"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-display text-xs font-bold tracking-wider text-brand-royal">
                  {outcomeNumber}
                </span>
                <h2
                  id="cs-outcome"
                  className="font-display text-lg sm:text-xl font-bold text-brand-navy"
                >
                  Outcome
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-slate-700 leading-relaxed">
                  {caseStudy.outcome}
                </p>
              </div>
            </section>
          )}

          {visualsNumber && (
            <section
              aria-labelledby="cs-visuals"
              className="pt-8 border-t border-slate-200 space-y-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-xs font-bold tracking-wider text-brand-royal">
                  {visualsNumber}
                </span>
                <h2
                  id="cs-visuals"
                  className="font-display text-lg sm:text-xl font-bold text-brand-navy"
                >
                  Visual Documentation
                </h2>
              </div>

              <div className="space-y-6">
                {visuals.map((visual) => (
                  <figure
                    key={visual.src}
                    className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs"
                  >
                    <Image
                      src={visual.src}
                      alt={visual.alt ?? project.title}
                      width={visual.width}
                      height={visual.height}
                      sizes="(min-width: 1024px) 896px, 95vw"
                      className="w-full h-auto block"
                    />
                    {visual.alt && (
                      <figcaption className="px-4 py-3 text-xs text-slate-600 border-t border-slate-100">
                        {visual.alt}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          <footer className="pt-10 mt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
            {nextCaseStudy && (
              <Link
                href={`/work/${nextCaseStudy.id}`}
                {...gaDataProps("project_open", {
                  project_id: nextCaseStudy.id,
                  project_title: nextCaseStudy.title,
                  category: nextCaseStudy.category,
                  action: "case_study",
                  source: "next_case_study",
                })}
                className="group rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-3 hover:border-brand-navy transition-colors"
              >
                <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                  Next Case Study
                </span>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-royal transition-colors leading-snug">
                      {nextCaseStudy.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      {nextCaseStudy.category}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-brand-navy shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            )}

            <div className="rounded-xl bg-brand-navy text-white p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
                  Work Together
                </p>
                <p className="font-display text-lg font-bold text-white leading-snug">
                  Interested in a similar digital product or AI workflow?
                </p>
              </div>
              <div>
                <Button
                  href="/#contact"
                  variant="onDark"
                  {...gaDataProps("cta_click", {
                    label: "case_study_start_conversation",
                    destination: "/#contact",
                  })}
                >
                  Start a Conversation
                </Button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
}
