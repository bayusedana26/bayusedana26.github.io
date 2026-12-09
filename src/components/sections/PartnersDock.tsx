"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { InstitutionalLogo } from "@/components/ui/InstitutionalLogo";
import { Marquee } from "@/components/ui/Marquee";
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
  }[] = [
    {
      key: "top5",
      label: "Top 5 Institutions",
      count: topInstitutional.length,
      items: topInstitutional,
      gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
    },
    {
      key: "employers",
      label: "Employers",
      count: employers.length,
      items: employers,
      gridClass: "grid-cols-1 sm:grid-cols-3",
    },
    {
      key: "training",
      label: "Training Partners",
      count: trainingPartners.length,
      items: trainingPartners,
      gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2",
    },
    {
      key: "industry",
      label: "Industry",
      count: industryPartners.length,
      items: industryPartners,
      gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2",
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
      setActiveTab(tabs[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      aria-labelledby="partners-dock-heading"
      className="bg-[#F1F5FA]/90 border-t border-slate-200/90 pt-6 pb-8 sm:pt-7 sm:pb-10"
    >
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 mb-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
        <h2
          id="partners-dock-heading"
          className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-royal"
        >
          Institutions &amp; Collaborations
        </h2>
        <p className="text-xs text-slate-600">
          Employers, training partners, institutional sessions &amp; fintech integrations
        </p>
      </div>

      <div className="space-y-1.5">
        <Marquee
          items={marqueeRowOne}
          direction="left"
          label="Employers, training partners, and industry collaborations"
        />
        <Marquee
          items={institutionalAll}
          direction="right"
          label="Institutional engagements"
        />
      </div>

      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 mt-5 pt-5 border-t border-slate-200/90">
        <div
          role="tablist"
          aria-label="Organizations by relationship type"
          className="flex flex-wrap items-center gap-2"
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
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={cn(
                  "relative inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-md border text-xs sm:text-sm font-medium transition-colors",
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

        <AnimatePresence mode="wait">
          <m.div
            key={currentTab.key}
            id={`partner-panel-${currentTab.key}`}
            role="tabpanel"
            aria-labelledby={`partner-tab-${currentTab.key}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <ul className={cn("grid gap-3", currentTab.gridClass)}>
              {currentTab.items.map((item) => {
                const badgeAsset = item.iconLogo ?? item.logo;
                const isFullBleed =
                  item.id === "itstep-academy" || item.id === "shopeepay";

                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg bg-white border border-slate-200/90 px-3.5 py-3 shadow-2xs"
                  >
                    <InstitutionalLogo
                      src={badgeAsset?.src}
                      alt={item.name}
                      width={badgeAsset?.width ?? 36}
                      height={badgeAsset?.height ?? 36}
                      className={isFullBleed ? "w-9 h-9 p-0" : "w-9 h-9 p-1"}
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-brand-navy leading-snug truncate">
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

            {currentTab.key === "top5" && additionalInstitutional.length > 0 && (
              <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-brand-navy">
                  Additional sessions:{" "}
                </span>
                {additionalInstitutional.map((p) => p.name).join(", ")}.
              </p>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
