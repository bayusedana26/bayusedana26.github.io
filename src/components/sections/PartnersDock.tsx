"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { InstitutionalLogo } from "@/components/ui/InstitutionalLogo";
import { Marquee } from "@/components/ui/Marquee";
import { trackEvent } from "@/lib/analytics";
import { Partner } from "@/types";
import { cn } from "@/lib/utils";

export interface PartnersDockProps {
  partners: Partner[];
}

type DockTabKey = "top5" | "employers" | "training" | "industry";

export function PartnersDock({ partners }: PartnersDockProps) {
  const [activeTab, setActiveTab] = useState<DockTabKey>("top5");
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const employers = partners.filter((p) => p.relationship === "employer");
  const trainingPartners = partners.filter(
    (p) => p.relationship === "training-partner"
  );
  const industryPartners = partners.filter(
    (p) => p.relationship === "industry-collaboration"
  );
  const institutionalAll = partners.filter(
    (p) => p.relationship === "institutional-engagement"
  );
  const topInstitutional = institutionalAll.filter((p) => p.featuredTop);
  const additionalInstitutional = institutionalAll.filter(
    (p) => !p.featuredTop
  );

  const marqueeRowOne = [...employers, ...trainingPartners, ...industryPartners];

  const tabs: {
    key: DockTabKey;
    label: string;
    count: number;
    items: Partner[];
    gridClass: string;
    footnoteLabel?: string;
    footnoteText: string;
  }[] = [
    {
      key: "top5",
      label: "Top 5 Institutions",
      count: topInstitutional.length,
      items: topInstitutional,
      gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
      footnoteLabel: "Additional sessions: ",
      footnoteText: `${additionalInstitutional.map((p) => p.name).join(", ")}.`,
    },
    {
      key: "employers",
      label: "Employers",
      count: employers.length,
      items: employers,
      gridClass: "grid-cols-1 sm:grid-cols-3",
      footnoteText:
        "Three formal full-time roles alongside independent freelance consulting since 2023.",
    },
    {
      key: "training",
      label: "Training Partners",
      count: trainingPartners.length,
      items: trainingPartners,
      gridClass: "grid-cols-1 sm:grid-cols-2",
      footnoteText:
        "Recurring technical instruction, Python coaching, and data analytics mentoring cohorts.",
    },
    {
      key: "industry",
      label: "Industry",
      count: industryPartners.length,
      items: industryPartners,
      gridClass: "grid-cols-1 sm:grid-cols-2",
      footnoteText:
        "Payment gateway and promotional campaign integrations delivered at PT Indofun Digital Technology.",
    },
  ];

  const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = tabs[nextIndex].key;
      setActiveTab(nextTab);
      trackEvent("partner_tab_select", { tab: nextTab });
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      aria-labelledby="partners-dock-heading"
      className="relative z-10 bg-[#EFF4FB]/90 backdrop-blur-[2px] border-t border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] pt-3 pb-4 sm:pt-3.5 sm:pb-4"
    >
      <div className="space-y-0.5">
        <Marquee
          items={marqueeRowOne}
          direction="left"
          compact
          label="Employers, training partners, and industry collaborations"
        />
        <Marquee
          items={institutionalAll}
          direction="right"
          compact
          label="Institutional engagements"
        />
      </div>

      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 mt-2.5 pt-2.5 border-t border-slate-200/90">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div className="min-w-0">
            <h2
              id="partners-dock-heading"
              className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-royal"
            >
              Institutions &amp; Collaborations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Organizations by relationship type"
            className="flex flex-wrap items-center gap-1.5"
          >
            {tabs.map((tab, index) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`partner-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`partner-panel-${tab.key}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    setActiveTab(tab.key);
                    trackEvent("partner_tab_select", { tab: tab.key });
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors",
                    isSelected
                      ? "text-white border-brand-navy"
                      : "bg-white text-brand-navy border-slate-300 hover:border-brand-navy"
                  )}
                >
                  {isSelected && (
                    <m.span
                      layoutId="partner-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[5px] bg-brand-navy"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={cn(
                      "relative z-10 text-[11px] tabular-nums",
                      isSelected ? "text-slate-300" : "text-slate-500"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={currentTab.key}
            id={`partner-panel-${currentTab.key}`}
            role="tabpanel"
            aria-labelledby={`partner-tab-${currentTab.key}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5"
          >
            <ul className={cn("grid gap-2.5", currentTab.gridClass)}>
              {currentTab.items.map((item) => {
                const badgeAsset = item.iconLogo ?? item.logo;
                const isFullBleed =
                  item.id === "itstep-academy" || item.id === "shopeepay";

                return (
                  <li
                    key={item.id}
                    title={`${item.name}: ${item.context}`}
                    className="h-full min-h-[66px] flex items-center gap-2.5 rounded-lg bg-white border border-slate-200/90 px-3 py-2 shadow-2xs"
                  >
                    <InstitutionalLogo
                      src={badgeAsset?.src}
                      alt={item.name}
                      width={badgeAsset?.width ?? 32}
                      height={badgeAsset?.height ?? 32}
                      className={isFullBleed ? "w-8 h-8 p-0" : "w-8 h-8 p-1"}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-navy leading-snug truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5 line-clamp-2">
                        {item.context}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-2 text-[11px] text-slate-600 leading-relaxed">
              {currentTab.footnoteLabel && (
                <span className="font-semibold text-brand-navy">
                  {currentTab.footnoteLabel}
                </span>
              )}
              {currentTab.footnoteText}
            </p>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
