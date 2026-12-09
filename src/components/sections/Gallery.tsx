"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { ChevronDown, ChevronUp, Maximize2 } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

export interface GalleryProps {
  items: GalleryItem[];
}

type GalleryGroup =
  | "All"
  | "Bank Indonesia"
  | "Dana Pensiun"
  | "Universities & Public";

const INITIAL_VISIBLE = 12;

function getGalleryGroup(item: GalleryItem): Exclude<GalleryGroup, "All"> {
  const org = (item.organization ?? "").toLowerCase();
  if (org.includes("bank indonesia")) return "Bank Indonesia";
  if (org.includes("dana pensiun")) return "Dana Pensiun";
  return "Universities & Public";
}

export function Gallery({ items }: GalleryProps) {
  const [activeGroup, setActiveGroup] = useState<GalleryGroup>("All");
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const groups = useMemo<{ key: GalleryGroup; count: number }[]>(() => {
    const candidates: GalleryGroup[] = [
      "All",
      "Bank Indonesia",
      "Dana Pensiun",
      "Universities & Public",
    ];
    return candidates
      .map((key) => ({
        key,
        count:
          key === "All"
            ? items.length
            : items.filter((item) => getGalleryGroup(item) === key).length,
      }))
      .filter((entry) => entry.key === "All" || entry.count > 0);
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeGroup === "All") return items;
    return items.filter((item) => getGalleryGroup(item) === activeGroup);
  }, [items, activeGroup]);

  const visibleItems = useMemo(() => {
    if (expanded || filteredItems.length <= INITIAL_VISIBLE) {
      return filteredItems;
    }
    return filteredItems.slice(0, INITIAL_VISIBLE);
  }, [filteredItems, expanded]);

  const hasMore = filteredItems.length > INITIAL_VISIBLE;

  const openPhoto = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };

  const handleGroupChange = (group: GalleryGroup) => {
    setActiveGroup(group);
    setExpanded(false);
    setActiveIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-x-clip py-16 sm:py-24 lg:py-28 bg-[#EDF3FA] bg-[radial-gradient(ellipse_55%_45%_at_12%_10%,rgba(22,165,245,0.11),transparent_62%),radial-gradient(ellipse_50%_45%_at_92%_88%,rgba(8,102,198,0.08),transparent_62%)] border-t border-slate-200/90"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-tech-dots opacity-70 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,black_20%,transparent_88%)]"
      />
      <span id="beyond" className="sr-only" aria-hidden="true" />
      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Professional Activity"
            title="Life in motion."
            uppercaseTitle
            intro="A compact visual archive of workshops, speaking engagements, and collaborations. Hover to preview larger, click to inspect full screen."
          />

          <p className="text-xs font-medium text-slate-600 shrink-0">
            Showing {visibleItems.length} of {filteredItems.length} moments
          </p>
        </div>

        {items.length > 0 && (
          <div
            role="group"
            aria-label="Filter gallery by institution group"
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2"
          >
            {groups.map((group) => {
              const isSelected = activeGroup === group.key;
              return (
                <button
                  key={group.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleGroupChange(group.key)}
                  className={cn(
                    "relative inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-md border text-sm font-medium transition-colors",
                    isSelected
                      ? "text-white border-brand-navy"
                      : "bg-white text-brand-navy border-slate-300 hover:border-brand-navy"
                  )}
                >
                  {isSelected && (
                    <m.span
                      layoutId="gallery-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[5px] bg-brand-navy"
                    />
                  )}
                  <span className="relative z-10">{group.key}</span>
                  <span
                    className={cn(
                      "relative z-10 text-xs tabular-nums",
                      isSelected ? "text-slate-300" : "text-slate-500"
                    )}
                  >
                    {group.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {visibleItems.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5">
              {visibleItems.map((item, index) => (
                <m.div
                  key={`${activeGroup}-${item.id}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: (index % 6) * 0.04,
                  }}
                  className="relative hover:z-30 focus-within:z-30"
                >
                  <button
                    type="button"
                    onClick={(event) => openPhoto(index, event.currentTarget)}
                    aria-label={`Open photo: ${item.caption ?? item.alt}`}
                    className="group relative block w-full text-left rounded-lg overflow-hidden bg-white border border-slate-200/90 shadow-2xs transition-all duration-300 ease-out sm:hover:scale-[1.18] hover:shadow-2xl hover:shadow-brand-navy/25 hover:border-brand-royal focus-visible:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width ?? 1200}
                        height={item.height ?? 900}
                        sizes="(min-width: 1024px) 16vw, (min-width: 768px) 24vw, (min-width: 640px) 32vw, 48vw"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 inline-flex items-center justify-center w-6 h-6 rounded bg-brand-navy/85 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="px-2.5 py-2 bg-white border-t border-slate-100">
                      <p className="text-[11px] font-semibold text-brand-navy truncate leading-tight">
                        {item.organization ?? item.caption}
                      </p>
                      {item.caption && (
                        <p className="text-[10px] text-slate-600 truncate mt-0.5 leading-tight">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </button>
                </m.div>
              ))}
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-md border border-brand-navy/60 bg-white text-brand-navy text-sm font-medium hover:border-brand-navy hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  {expanded ? (
                    <>
                      <span>Show compact view ({INITIAL_VISIBLE})</span>
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        Show all {filteredItems.length} moments (+
                        {filteredItems.length - INITIAL_VISIBLE} more)
                      </span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div
            role="status"
            className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center"
          >
            <p className="text-sm text-slate-600">
              No gallery documentation items have been added yet.
            </p>
          </div>
        )}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
