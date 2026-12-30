"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Award,
  Briefcase,
  ChevronDown,
  ExternalLink,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { InstitutionalLogo } from "@/components/ui/InstitutionalLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { trackEvent } from "@/lib/analytics";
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
  defaultExpanded,
  onFocusChange,
}: {
  item: ExperienceItem;
  index: number;
  defaultExpanded: boolean;
  onFocusChange: (id: string) => void;
}) {
  const entryRef = useRef<HTMLLIElement>(null);
  const isInFocus = useInView(entryRef, { margin: "-35% 0px -45% 0px" });
  const [expanded, setExpanded] = useState(defaultExpanded);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isInFocus) {
      onFocusChange(item.id);
    }
  }, [isInFocus, item.id, onFocusChange]);

  return (
    <li ref={entryRef} id={`exp-${item.id}`} className="relative scroll-mt-24">
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[31px] sm:-left-[39px] top-4 w-3.5 h-3.5 rounded-full border-2 border-brand-royal transition-all duration-300",
          isInFocus || item.current ? "bg-brand-royal" : "bg-white",
          isInFocus && "scale-110 ring-4 ring-brand-royal/20"
        )}
      />

      <Reveal delay={index * 0.05}>
        <article
          className={cn(
            "rounded-xl bg-[#F8FAFD] border p-5 sm:p-6 space-y-4 transition-all duration-300",
            isInFocus
              ? "border-brand-royal/50 bg-white shadow-sm"
              : "border-slate-200"
          )}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3.5">
            <div className="flex items-start gap-3.5">
              <InstitutionalLogo
                src={item.logo?.src}
                alt={item.organization}
                width={item.logo?.width ?? 48}
                height={item.logo?.height ?? 48}
                className="w-11 h-11 p-1.5"
              />

              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-[1.2rem] font-bold tracking-tight text-brand-navy leading-snug">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-brand-royal mt-0.5">
                  {item.organization}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0 text-xs">
              <span className="font-display font-semibold text-brand-navy whitespace-nowrap">
                {item.start} - {item.end}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 font-semibold border",
                  item.current
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-blue-50 border-blue-200/80 text-brand-royal"
                )}
              >
                {item.current && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-600"
                  />
                )}
                <span>{item.current ? "Current · Full-Time" : item.employmentType}</span>
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            {item.summary}
          </p>

          {item.achievements.length > 0 && (
            <div className="rounded-r-lg border-l-2 border-brand-royal bg-[#F2F7FD] px-3.5 py-2.5 space-y-1">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-royal">
                Key Impact
              </p>
              <ul className="space-y-1 text-sm text-brand-navy leading-relaxed">
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}

          {item.responsibilities.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() =>
                  setExpanded((prev) => {
                    const next = !prev;
                    trackEvent("experience_expand", {
                      role_id: item.id,
                      organization: item.organization,
                      action: next ? "expand" : "collapse",
                    });
                    return next;
                  })
                }
                aria-expanded={expanded}
                aria-controls={`resp-${item.id}`}
                className="inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 -ml-3 rounded-md text-xs font-semibold text-brand-navy hover:text-brand-royal hover:bg-slate-100/80 transition-colors"
              >
                <span>
                  {expanded
                    ? "Hide responsibilities"
                    : `View responsibilities (${item.responsibilities.length})`}
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    expanded && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <m.div
                    id={`resp-${item.id}`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="pt-2 pb-1 space-y-1.5 text-sm text-slate-600 leading-relaxed list-disc pl-5 marker:text-brand-royal">
                      {item.responsibilities.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {item.techStack.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
                Tech Stack Used
              </p>
              <ul
                aria-label="Technology stack used in this role"
                className="flex flex-wrap gap-1.5"
              >
                {item.techStack.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-brand-navy shadow-2xs"
                  >
                    {tool.icon && (
                      <ToolIcon
                        name={tool.icon}
                        size={14}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                    )}
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </Reveal>
    </li>
  );
}

function CertificateCard({
  cert,
  index,
  featured = false,
  onOpen,
}: {
  cert: Certification;
  index: number;
  featured?: boolean;
  onOpen: (
    index: number,
    trigger: HTMLElement,
    source: "card_image" | "full_scan_button"
  ) => void;
}) {
  return (
    <article
      className={cn(
        "group rounded-xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs hover:border-brand-royal/50 hover:shadow-md transition-all duration-300 flex flex-col",
        featured && "ring-1 ring-brand-royal/10"
      )}
    >
      <button
        type="button"
        onClick={(event) => onOpen(index, event.currentTarget, "card_image")}
        aria-label={`Inspect certificate: ${cert.title}`}
        className={cn(
          "relative block w-full bg-[#F1F5FA] border-b border-slate-200 text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-royal",
          featured ? "p-3 sm:p-3.5" : "p-2.5"
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200/90 bg-white">
          <Image
            src={cert.image.src}
            alt={cert.image.alt ?? cert.title}
            width={cert.image.width}
            height={cert.image.height}
            sizes={
              featured
                ? "(min-width: 1024px) 44vw, 94vw"
                : "(min-width: 1024px) 29vw, (min-width: 640px) 46vw, 94vw"
            }
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-brand-navy/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-95 group-hover:bg-brand-royal transition-colors"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Inspect</span>
          </span>
        </div>
      </button>

      <div
        className={cn(
          "flex-1 flex flex-col justify-between gap-3",
          featured ? "p-5" : "p-4"
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-royal truncate">
              {cert.issuer}
            </p>
            {cert.verifyUrl && (
              <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 shrink-0">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                <span>Verified</span>
              </span>
            )}
          </div>
          <h4
            className={cn(
              "font-display font-bold text-brand-navy leading-snug mt-1.5",
              featured ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
            )}
          >
            {cert.title}
          </h4>
          <p className="text-xs text-slate-600 mt-1">
            Issued {cert.date}
            {cert.credentialId ? ` · ID ${cert.credentialId}` : ""}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(event) =>
              onOpen(index, event.currentTarget, "full_scan_button")
            }
            className="inline-flex items-center gap-1.5 min-h-11 text-xs font-semibold text-brand-navy hover:text-brand-royal transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Full scan</span>
          </button>

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("certificate_verify_click", {
                  cert_id: cert.id,
                  cert_title: cert.title,
                  issuer: cert.issuer,
                  source: "card",
                })
              }
              aria-label={`Open official verification for ${cert.title}`}
              className="inline-flex items-center gap-1 min-h-11 text-xs font-semibold text-brand-royal hover:text-brand-navy transition-colors"
            >
              <span>Official URL</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Experience({
  experiences,
  education,
  certifications,
}: ExperienceProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const freelanceRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const formalRoles = experiences.filter((e) => e.employmentType === "Full-Time");
  const freelanceRole = experiences.find((e) => e.employmentType === "Freelance");

  const [activeRoleId, setActiveRoleId] = useState<string>(
    formalRoles[0]?.id ?? ""
  );
  const [freelanceExpanded, setFreelanceExpanded] = useState(false);
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const certTriggerRef = useRef<HTMLElement | null>(null);

  const freelanceInView = useInView(freelanceRef, {
    margin: "-35% 0px -45% 0px",
  });

  useEffect(() => {
    if (freelanceInView && freelanceRole) {
      setActiveRoleId(freelanceRole.id);
    }
  }, [freelanceInView, freelanceRole]);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const openCert = (
    index: number,
    trigger: HTMLElement,
    source: "card_image" | "full_scan_button"
  ) => {
    const cert = certifications[index];
    if (cert) {
      trackEvent("certificate_open", {
        cert_id: cert.id,
        cert_title: cert.title,
        issuer: cert.issuer,
        source,
      });
    }
    certTriggerRef.current = trigger;
    setActiveCertIndex(index);
  };

  const jumpToElement = (elementId: string, roleId?: string) => {
    trackEvent("experience_console_click", { target: roleId ?? elementId });
    if (roleId) setActiveRoleId(roleId);
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const featuredCerts = certifications.slice(0, 2);
  const secondaryCerts = certifications.slice(2);

  const chapterItems = [
    ...formalRoles.map((role, idx) => ({
      id: role.id,
      targetId: `exp-${role.id}`,
      number: `0${idx + 1}`,
      title: role.organization,
      subtitle: `${role.start} - ${role.end}`,
      badge: role.current ? "Current" : "Full-Time",
      isCurrent: role.current,
    })),
    ...(freelanceRole
      ? [
          {
            id: freelanceRole.id,
            targetId: `exp-${freelanceRole.id}`,
            number: `0${formalRoles.length + 1}`,
            title: "Freelance Practice",
            subtitle: `${freelanceRole.start} - ${freelanceRole.end}`,
            badge: "Parallel",
            isCurrent: true,
          },
        ]
      : []),
  ];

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
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-5">
            <SectionHeading
              headingId="experience-heading"
              eyebrow="Professional Experience"
              title="The journey so far."
              uppercaseTitle
              intro="Three official full-time roles alongside an active freelance consulting and mentoring track since 2023."
            />

            <nav
              aria-label="Career chapters"
              className="rounded-xl bg-[#F1F5FA]/95 border border-slate-200/90 p-4 space-y-2"
            >
              <div className="flex items-center justify-between px-1 pb-1.5 border-b border-slate-200/80 text-xs">
                <span className="font-display font-bold uppercase tracking-[0.12em] text-brand-navy">
                  Career Console
                </span>
                <span className="font-medium text-slate-600">Since 2021</span>
              </div>

              <ul className="space-y-1">
                {chapterItems.map((chapter) => {
                  const isActive = activeRoleId === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToElement(chapter.targetId, chapter.id)
                        }
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "w-full min-h-11 flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left border transition-all",
                          isActive
                            ? "bg-white border-brand-royal/50 shadow-2xs"
                            : "bg-transparent border-transparent hover:bg-white/70 hover:border-slate-200"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={cn(
                              "font-display text-[11px] font-bold tabular-nums shrink-0",
                              isActive ? "text-brand-royal" : "text-slate-500"
                            )}
                          >
                            {chapter.number}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={cn(
                                "text-xs font-semibold truncate leading-snug",
                                isActive ? "text-brand-navy" : "text-slate-700"
                              )}
                            >
                              {chapter.title}
                            </p>
                            <p className="text-[11px] text-slate-600 truncate">
                              {chapter.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          className={cn(
                            "shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold",
                            chapter.badge === "Current"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : chapter.badge === "Parallel"
                                ? "bg-brand-navy text-white"
                                : "bg-slate-200/70 text-slate-700"
                          )}
                        >
                          {chapter.badge}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => jumpToElement("credentials")}
                  className="w-full min-h-11 flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-brand-royal hover:bg-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Education &amp; Certifications ({certifications.length})</span>
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-slate-600 mb-5">
                Official Full-Time Roles ({formalRoles.length})
              </p>

              <div ref={listRef} className="relative pl-9 sm:pl-12">
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-0.5 bg-slate-200"
                />
                <m.div
                  aria-hidden="true"
                  style={{
                    scaleY: prefersReducedMotion ? 1 : scaleY,
                    transformOrigin: "top",
                  }}
                  className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-0.5 bg-brand-royal"
                />

                <ol className="space-y-6">
                  {formalRoles.map((item, index) => (
                    <TimelineEntry
                      key={item.id}
                      item={item}
                      index={index}
                      defaultExpanded={index === 0}
                      onFocusChange={setActiveRoleId}
                    />
                  ))}
                </ol>
              </div>
            </div>

            {freelanceRole && (
              <Reveal>
                <div
                  ref={freelanceRef}
                  id={`exp-${freelanceRole.id}`}
                  className="relative scroll-mt-24 rounded-xl bg-brand-navy text-white overflow-hidden shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_80%_80%_at_90%_20%,black_18%,transparent_80%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="relative z-10 h-1 w-full bg-gradient-to-r from-brand-royal to-brand-electric"
                  />
                  <div className="relative z-10 p-6 sm:p-7 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div
                          aria-hidden="true"
                          className="w-11 h-11 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-brand-electric shrink-0"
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

                    {freelanceRole.achievements.length > 0 && (
                      <div className="rounded-r-lg border-l-2 border-brand-electric bg-white/[0.06] px-3.5 py-2.5 space-y-1">
                        <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-electric">
                          Track Highlight
                        </p>
                        <ul className="space-y-1 text-sm text-white leading-relaxed">
                          {freelanceRole.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setFreelanceExpanded((prev) => {
                            const next = !prev;
                            trackEvent("experience_expand", {
                              role_id: freelanceRole.id,
                              organization: freelanceRole.organization,
                              action: next ? "expand" : "collapse",
                            });
                            return next;
                          })
                        }
                        aria-expanded={freelanceExpanded}
                        aria-controls="resp-freelance"
                        className="inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 -ml-3 rounded-md text-xs font-semibold text-brand-electric hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <span>
                          {freelanceExpanded
                            ? "Hide responsibilities"
                            : `View scope & responsibilities (${freelanceRole.responsibilities.length})`}
                        </span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            freelanceExpanded && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {freelanceExpanded && (
                          <m.div
                            id="resp-freelance"
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <ul className="pt-2 pb-1 space-y-1.5 text-sm text-slate-300 leading-relaxed list-disc pl-5 marker:text-brand-electric">
                              {freelanceRole.responsibilities.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {freelanceRole.techStack.length > 0 && (
                      <div className="pt-3 border-t border-white/15 space-y-2">
                        <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300">
                          Tech Stack Used
                        </p>
                        <ul
                          aria-label="Technology stack used in freelance practice"
                          className="flex flex-wrap gap-1.5"
                        >
                          {freelanceRole.techStack.map((tool) => (
                            <li
                              key={tool.name}
                              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.08] px-2.5 py-1 text-xs font-medium text-slate-100"
                            >
                              {tool.icon && (
                                <ToolIcon
                                  name={tool.icon}
                                  size={14}
                                  onDark
                                  className="w-3.5 h-3.5 shrink-0"
                                />
                              )}
                              <span>{tool.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>

        <div
          id="credentials"
          className="mt-16 sm:mt-20 pt-14 border-t border-slate-200 space-y-10 scroll-mt-24"
        >
          <div className="space-y-4">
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
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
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

          <div className="rounded-2xl bg-[#EEF4FB]/90 border border-slate-200/90 p-5 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                  Verified Credentials ({certifications.length})
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-navy mt-1">
                  Certifications
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Click any certificate scan to inspect full resolution and credential details.
              </p>
            </div>

            <div className="space-y-5">
              {featuredCerts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {featuredCerts.map((cert, index) => (
                    <CertificateCard
                      key={cert.id}
                      cert={cert}
                      index={index}
                      featured
                      onOpen={openCert}
                    />
                  ))}
                </div>
              )}

              {secondaryCerts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {secondaryCerts.map((cert, offset) => (
                    <CertificateCard
                      key={cert.id}
                      cert={cert}
                      index={featuredCerts.length + offset}
                      onOpen={openCert}
                    />
                  ))}
                </div>
              )}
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
