"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Briefcase, ExternalLink, Maximize2 } from "lucide-react";
import { CertificateModal } from "@/components/ui/CertificateModal";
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

function TimelineEntry({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const entryRef = useRef<HTMLLIElement>(null);
  const isInFocus = useInView(entryRef, { margin: "-35% 0px -35% 0px" });

  return (
    <li ref={entryRef} className="relative">
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[31px] sm:-left-[39px] top-3 w-3.5 h-3.5 rounded-full border-2 border-brand-royal transition-all duration-300",
          isInFocus || item.current ? "bg-brand-royal" : "bg-white",
          isInFocus && "scale-110 ring-4 ring-brand-royal/20"
        )}
      />

      <Reveal delay={index * 0.05}>
        <article
          className={cn(
            "rounded-xl bg-[#F8FAFD] border p-6 sm:p-7 space-y-4 transition-colors duration-300",
            isInFocus ? "border-brand-royal/45 bg-white shadow-sm" : "border-slate-200"
          )}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <InstitutionalLogo
                src={item.logo?.src}
                alt={item.organization}
                width={item.logo?.width ?? 48}
                height={item.logo?.height ?? 48}
                className="w-12 h-12 p-1.5"
              />

              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-navy leading-snug">
                  {item.role}
                </h3>
                <p className="text-sm sm:text-[15px] font-medium text-brand-royal mt-0.5">
                  {item.organization}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0 text-xs">
              <span className="font-display font-semibold text-brand-navy whitespace-nowrap">
                {item.start} - {item.end}
              </span>
              <span className="rounded bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 font-semibold text-brand-royal">
                {item.employmentType}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            {item.summary}
          </p>

          <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed list-disc pl-5 marker:text-brand-royal">
            {item.responsibilities.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          {item.achievements.length > 0 && (
            <div className="pt-3.5 border-t border-slate-200 space-y-1.5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand-navy">
                Highlights
              </p>
              <ul className="space-y-1 text-sm text-slate-700 leading-relaxed list-disc pl-5 marker:text-brand-navy">
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}

          {item.tags.length > 0 && (
            <ul
              aria-label="Relevant skills and tools"
              className="flex flex-wrap gap-1.5 pt-1"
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
}

export function Experience({
  experiences,
  education,
  certifications,
}: ExperienceProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const certTriggerRef = useRef<HTMLElement | null>(null);

  const formalRoles = experiences.filter((e) => e.employmentType === "Full-Time");
  const freelanceRole = experiences.find((e) => e.employmentType === "Freelance");

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const openCert = (index: number, trigger: HTMLElement) => {
    certTriggerRef.current = trigger;
    setActiveCertIndex(index);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#FAFBFD] via-white to-[#F7FAFE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_8%_14%,rgba(8,102,198,0.065),transparent_62%),radial-gradient(ellipse_48%_40%_at_92%_78%,rgba(22,165,245,0.075),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 right-0 w-[420px] bg-tech-dots opacity-70 [mask-image:radial-gradient(ellipse_85%_65%_at_85%_35%,black_18%,transparent_78%)]"
      />
      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-6">
            <SectionHeading
              headingId="experience-heading"
              eyebrow="Professional Experience"
              title="The journey so far."
              uppercaseTitle
              intro="Three official full-time roles alongside an active freelance consulting and mentoring track since 2023."
            />

            <div className="rounded-xl bg-[#F1F5FA] border border-slate-200/90 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-bold uppercase tracking-[0.12em] text-brand-navy">
                  Career Track
                </span>
                <span className="font-medium text-slate-600">Since 2021</span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <p className="font-display text-2xl font-bold text-brand-navy">
                    {formalRoles.length}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Official Roles
                  </p>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <p className="font-display text-2xl font-bold text-brand-royal">
                    2023+
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Freelance Practice
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-slate-600 mb-5">
                Official Full-Time Roles
              </p>

              <div ref={listRef} className="relative pl-9 sm:pl-12">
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

                <ol className="space-y-8">
                  {formalRoles.map((item, index) => (
                    <TimelineEntry key={item.id} item={item} index={index} />
                  ))}
                </ol>
              </div>
            </div>

            {freelanceRole && (
              <Reveal>
                <div className="relative rounded-xl bg-brand-navy text-white overflow-hidden shadow-sm">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_80%_80%_at_90%_20%,black_18%,transparent_80%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="relative z-10 h-1 w-full bg-gradient-to-r from-brand-royal to-brand-electric"
                  />
                  <div className="relative z-10 p-6 sm:p-8 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          aria-hidden="true"
                          className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-brand-electric shrink-0"
                        >
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
                            Parallel Independent Track
                          </p>
                          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white mt-1 leading-snug">
                            {freelanceRole.role}
                          </h3>
                          <p className="text-sm text-slate-300 mt-0.5">
                            {freelanceRole.organization}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0 text-xs">
                        <span className="font-display font-semibold text-white whitespace-nowrap">
                          {freelanceRole.start} - {freelanceRole.end}
                        </span>
                        <span className="rounded bg-white/10 border border-white/20 px-2.5 py-0.5 font-medium text-brand-electric">
                          {freelanceRole.employmentType}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      {freelanceRole.summary}
                    </p>

                    <ul className="space-y-1.5 text-sm text-slate-300 leading-relaxed list-disc pl-5 marker:text-brand-electric">
                      {freelanceRole.responsibilities.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    {freelanceRole.achievements.length > 0 && (
                      <div className="pt-3.5 border-t border-white/15">
                        <ul className="space-y-1 text-sm text-white leading-relaxed list-disc pl-5 marker:text-brand-electric">
                          {freelanceRole.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <ul
                      aria-label="Freelance focus areas"
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {freelanceRole.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>

        <div
          id="credentials"
          className="mt-16 sm:mt-20 pt-14 border-t border-slate-200 space-y-12"
        >
          <div className="space-y-5">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                Academic Background
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-brand-navy mt-1">
                Education
              </h3>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <li
                  key={edu.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFD] p-5"
                >
                  <InstitutionalLogo
                    src={edu.logo?.src}
                    alt={edu.institution}
                    width={edu.logo?.width}
                    height={edu.logo?.height}
                    className="w-12 h-12 p-1.5"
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

          <div className="rounded-2xl bg-[#F1F5FA] border border-slate-200/90 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                  Verified Credentials
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-navy mt-1">
                  Certifications
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Click any certificate to inspect the full scan and credential details.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certifications.map((cert, index) => (
                <article
                  key={cert.id}
                  className="group rounded-xl bg-white border border-slate-200 overflow-hidden shadow-2xs hover:border-brand-royal/50 hover:shadow-md transition-all duration-300 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={(event) => openCert(index, event.currentTarget)}
                    aria-label={`Inspect certificate: ${cert.title}`}
                    className="relative block w-full bg-slate-100 p-2.5 border-b border-slate-200 text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-royal"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200/90 bg-white">
                      <Image
                        src={cert.image.src}
                        alt={cert.image.alt ?? cert.title}
                        width={cert.image.width}
                        height={cert.image.height}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 94vw"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-brand-navy/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100 transition-opacity"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>View</span>
                      </span>
                    </div>
                  </button>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-royal">
                        {cert.issuer}
                      </p>
                      <h4 className="font-display text-base font-bold text-brand-navy leading-snug mt-1">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Issued {cert.date}
                        {cert.credentialId ? ` · ID ${cert.credentialId}` : ""}
                      </p>
                    </div>

                    {cert.verifyUrl && (
                      <div className="pt-2 border-t border-slate-100">
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open official verification for ${cert.title}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-royal hover:text-brand-navy transition-colors"
                        >
                          <span>Official verification link</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertificateModal
        items={certifications}
        activeIndex={activeCertIndex}
        onClose={() => setActiveCertIndex(null)}
        onNavigate={(nextIndex) => setActiveCertIndex(nextIndex)}
        returnFocusTo={certTriggerRef.current}
      />
    </section>
  );
}
