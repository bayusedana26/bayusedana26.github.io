"use client";

import React, { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { InstitutionalLogo } from "@/components/ui/InstitutionalLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Certification, Education, ExperienceItem } from "@/types";
import { cn } from "@/lib/utils";

export interface ExperienceProps {
  experiences: ExperienceItem[];
  education: Education[];
  certifications: Certification[];
}

export function Experience({
  experiences,
  education,
  certifications,
}: ExperienceProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 lg:py-28 bg-white border-y border-slate-200"
    >
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              headingId="experience-heading"
              eyebrow="Professional Experience"
              title="The journey so far."
              uppercaseTitle
              intro="In-house engineering, business analytics, independent IT consulting, and applied AI training."
            />
          </div>

          <div ref={listRef} className="lg:col-span-8 relative pl-9 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-0.5 bg-slate-200"
            />
            <m.div
              aria-hidden="true"
              style={{
                scaleY: prefersReducedMotion ? 1 : scaleY,
                transformOrigin: "top",
              }}
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-0.5 bg-brand-royal"
            />

            <ol className="space-y-10 sm:space-y-12">
              {experiences.map((item, index) => {
                const isTrainer = item.id.includes("trainer");

                return (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[31px] sm:-left-[39px] top-2.5 w-3.5 h-3.5 rounded-full border-2 border-brand-royal",
                        item.current ? "bg-brand-royal" : "bg-white"
                      )}
                    />

                    <Reveal delay={index * 0.04}>
                      <article className="rounded-xl bg-brand-paper border border-slate-200 p-6 sm:p-8 space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                          <div className="flex items-start gap-4">
                            {item.logo ? (
                              <InstitutionalLogo
                                src={item.logo.src}
                                alt={item.organization}
                                width={item.logo.width}
                                height={item.logo.height}
                                className="w-12 h-12 p-1.5"
                              />
                            ) : (
                              <div
                                aria-hidden="true"
                                className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-brand-royal shrink-0"
                              >
                                {isTrainer ? (
                                  <GraduationCap className="w-5 h-5" />
                                ) : (
                                  <Briefcase className="w-5 h-5" />
                                )}
                              </div>
                            )}

                            <div className="min-w-0">
                              <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-navy leading-snug">
                                {item.role}
                              </h3>
                              <p className="text-sm sm:text-[15px] font-medium text-brand-royal mt-0.5">
                                {item.organization}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0 text-xs">
                            <span className="font-display font-semibold text-brand-navy whitespace-nowrap">
                              {item.start} - {item.end}
                            </span>
                            <span className="rounded border border-slate-300 bg-white px-2.5 py-0.5 font-medium text-slate-700">
                              {item.employmentType}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {item.summary}
                        </p>

                        <ul className="space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5 marker:text-brand-royal">
                          {item.responsibilities.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        {item.achievements.length > 0 && (
                          <div className="pt-4 border-t border-slate-200 space-y-2">
                            <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand-navy">
                              Highlights
                            </p>
                            <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed list-disc pl-5 marker:text-brand-navy">
                              {item.achievements.map((achievement) => (
                                <li key={achievement}>{achievement}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.tags.length > 0 && (
                          <ul
                            aria-label="Relevant skills and tools"
                            className="flex flex-wrap gap-2 pt-1"
                          >
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div
          id="credentials"
          className="mt-16 sm:mt-20 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                Academic Background
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-brand-navy mt-1">
                Education
              </h3>
            </div>

            <ul className="space-y-4">
              {education.map((edu) => (
                <li
                  key={edu.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-brand-paper p-5"
                >
                  <InstitutionalLogo
                    src={edu.logo?.src}
                    alt={edu.institution}
                    width={edu.logo?.width}
                    height={edu.logo?.height}
                    className="w-11 h-11 p-1.5"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="font-display text-base font-bold text-brand-navy leading-snug">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-slate-700">{edu.degree}</p>
                    <p className="text-xs font-medium text-slate-600">
                      {edu.period}
                      {edu.gpa ? ` · ${edu.gpa}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                Verified Learning
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-brand-navy mt-1">
                Certifications
              </h3>
            </div>

            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-display text-base font-semibold text-brand-navy">
                      {cert.title}
                    </p>
                    <p className="text-sm text-slate-600">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-md border border-slate-300 bg-white text-sm font-medium text-brand-navy hover:border-brand-navy transition-colors shrink-0 self-start sm:self-center"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    cert.credentialId && (
                      <span className="text-xs font-medium text-slate-600 shrink-0">
                        ID: {cert.credentialId}
                      </span>
                    )
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
