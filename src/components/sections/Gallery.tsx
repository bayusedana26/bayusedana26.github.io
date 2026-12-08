"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

export interface GalleryProps {
  items: GalleryItem[];
}

type GalleryGroup = "All" | "Bank Indonesia" | "Dana Pensiun" | "Universities & Public";

const MOBILE_INITIAL_COUNT = 8;

function getGalleryGroup(item: GalleryItem): Exclude<GalleryGroup, "All"> {
  const org = (item.organization ?? "").toLowerCase();
  if (org.includes("bank indonesia")) return "Bank Indonesia";
  if (org.includes("dana pensiun")) return "Dana Pensiun";
  return "Universities & Public";
}

export function Gallery({ items }: GalleryProps) {
  const [activeGroup, setActiveGroup] = useState<GalleryGroup>("All");
  const [showAllMobile, setShowAllMobile] = useState(false);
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

  const openPhoto = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };

  const handleGroupChange = (group: GalleryGroup) => {
    setActiveGroup(group);
    setActiveIndex(null);
  };

  const canToggleMobile =
    activeGroup === "All" && filteredItems.length > MOBILE_INITIAL_COUNT;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <span id="beyond" className="sr-only" aria-hidden="true" />
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          headingId="gallery-heading"
          align="center"
          eyebrow="Professional Activity"
          title="Life in motion."
          uppercaseTitle
          intro="A collection of moments, experiences, collaborations, and everything in between."
        />

        {items.length > 0 && (
          <div
            role="group"
            aria-label="Filter gallery by institution group"
            className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2"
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

        {filteredItems.length > 0 ? (
          <>
            <div className="mt-10 sm:mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
              {filteredItems.map((item, index) => {
                const hasDimensions = Boolean(item.width && item.height);
                const hiddenOnMobile =
                  canToggleMobile &&
                  !showAllMobile &&
                  index >= MOBILE_INITIAL_COUNT;

                return (
                  <m.div
                    key={`${activeGroup}-${item.id}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.75,
                      ease: [0.22, 1, 0.36, 1],
                      delay: (index % 3) * 0.06,
                    }}
                    className={cn(
                      "break-inside-avoid mb-4 sm:mb-6",
                      hiddenOnMobile && "hidden sm:block"
                    )}
                  >
                    <button
                      type="button"
                      onClick={(event) => openPhoto(index, event.currentTarget)}
                      aria-label={`Open photo: ${item.caption ?? item.alt}`}
                      className="group block w-full text-left rounded-lg overflow-hidden bg-white border border-slate-200 hover:border-brand-navy/40 transition-colors"
                    >
                      {item.crop === "tall" ? (
                        <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={item.width ?? 1200}
                            height={item.height ?? 900}
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : item.crop === "square" ? (
                        <div className="aspect-square w-full overflow-hidden bg-slate-100">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={item.width ?? 1200}
                            height={item.height ?? 1200}
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : hasDimensions ? (
                        <div className="w-full overflow-hidden bg-slate-100">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={item.width}
                            height={item.height}
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : (
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      )}

                      {(item.organization || item.caption) && (
                        <div className="px-3.5 py-3 bg-white border-t border-slate-100 flex items-baseline justify-between gap-3">
                          <span className="text-xs font-medium text-brand-navy truncate">
                            {item.organization ?? item.caption}
                          </span>
                          {item.location && (
                            <span className="text-xs text-slate-500 shrink-0">
                              {item.location}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  </m.div>
                );
              })}
            </div>

            {canToggleMobile && (
              <div className="mt-6 flex justify-center sm:hidden">
                <button
                  type="button"
                  onClick={() => setShowAllMobile((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-md border border-brand-navy/60 bg-white text-brand-navy text-sm font-medium hover:border-brand-navy hover:bg-slate-50 transition-colors"
                >
                  {showAllMobile ? (
                    <>
                      <span>Show fewer moments</span>
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Show all {filteredItems.length} moments</span>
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
            className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center"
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
