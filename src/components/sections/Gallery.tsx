"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
} from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { trackEvent } from "@/lib/analytics";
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

function getGalleryGroup(item: GalleryItem): Exclude<GalleryGroup, "All"> {
  const org = (item.organization ?? "").toLowerCase();
  if (org.includes("bank indonesia")) return "Bank Indonesia";
  if (org.includes("dana pensiun")) return "Dana Pensiun";
  return "Universities & Public";
}

export function Gallery({ items }: GalleryProps) {
  const [activeGroup, setActiveGroup] = useState<GalleryGroup>("All");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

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

  const safeIndex =
    filteredItems.length > 0
      ? Math.min(selectedIndex, filteredItems.length - 1)
      : 0;
  const activeItem = filteredItems[safeIndex];
  const isPortraitPhoto =
    activeItem &&
    (activeItem.height ?? 900) > (activeItem.width ?? 1200);

  const openLightbox = (
    index: number,
    trigger: HTMLElement,
    source: "stage" | "fullscreen_button" | "active_thumbnail"
  ) => {
    const item = filteredItems[index];
    if (item) {
      trackEvent("gallery_lightbox_open", {
        item_id: item.id,
        organization: item.organization ?? "Professional Activity",
        source,
      });
    }
    triggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const scrollThumbIntoStrip = (index: number) => {
    const thumb = thumbRefs.current[index];
    const strip = stripRef.current;
    if (!thumb || !strip) return;
    const targetLeft =
      thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const selectMoment = (
    index: number,
    method?: "thumbnail" | "prev" | "next"
  ) => {
    setSelectedIndex(index);
    scrollThumbIntoStrip(index);
    if (method && filteredItems[index]) {
      const item = filteredItems[index];
      trackEvent("gallery_select", {
        item_id: item.id,
        organization: item.organization ?? "Professional Activity",
        method,
      });
    }
  };

  const stepMoment = (delta: number) => {
    if (filteredItems.length <= 1) return;
    const next =
      (safeIndex + delta + filteredItems.length) % filteredItems.length;
    selectMoment(next, delta > 0 ? "next" : "prev");
  };

  const scrollStripBy = (deltaPx: number) => {
    trackEvent("gallery_strip_scroll", {
      direction: deltaPx > 0 ? "right" : "left",
    });
    stripRef.current?.scrollBy({
      left: deltaPx,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleGroupChange = (group: GalleryGroup) => {
    trackEvent("gallery_filter", { group });
    setActiveGroup(group);
    setSelectedIndex(0);
    setLightboxIndex(null);
    stripRef.current?.scrollTo({ left: 0, behavior: "auto" });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-x-clip py-14 sm:py-16 lg:py-20 bg-[#EDF3FA] bg-[radial-gradient(ellipse_55%_45%_at_12%_10%,rgba(22,165,245,0.11),transparent_62%),radial-gradient(ellipse_50%_45%_at_92%_88%,rgba(8,102,198,0.08),transparent_62%)] border-t border-slate-200/90"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-tech-dots opacity-70 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,black_20%,transparent_88%)]"
      />
      <span id="beyond" className="sr-only" aria-hidden="true" />
      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Professional Activity"
            title="Life in motion."
            uppercaseTitle
            intro="Workshops, speaking engagements, and institutional trainings. Hover thumbnails to zoom, click to feature, or open fullscreen."
            className="max-w-xl"
          />

          {items.length > 0 && (
            <div
              role="group"
              aria-label="Filter gallery by institution group"
              className="flex flex-wrap xl:flex-nowrap items-center gap-1.5 shrink-0"
            >
              {groups.map((group) => {
                const isSelected = activeGroup === group.key;
                const displayLabel =
                  group.key === "Universities & Public"
                    ? "Campuses & Public"
                    : group.key;
                return (
                  <button
                    key={group.key}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Filter gallery by ${group.key} (${group.count})`}
                    onClick={() => handleGroupChange(group.key)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-md border text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors",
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
                    <span className="relative z-10">{displayLabel}</span>
                    <span
                      className={cn(
                        "relative z-10 text-[11px] tabular-nums",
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
        </div>

        {activeItem ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden lg:grid lg:grid-cols-12">
              <div className="lg:col-span-8 relative bg-[#0A1733] overflow-hidden">
                <AnimatePresence mode="wait">
                  <m.div
                    key={`${activeGroup}-${activeItem.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[16/10] lg:aspect-[16/9] lg:max-h-[400px] w-full"
                  >
                    <button
                      type="button"
                      onClick={(event) =>
                        openLightbox(safeIndex, event.currentTarget, "stage")
                      }
                      aria-label={`Open fullscreen photo: ${activeItem.caption ?? activeItem.alt}`}
                      className="group relative block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-electric"
                    >
                      <Image
                        src={activeItem.src}
                        alt={activeItem.alt}
                        width={activeItem.width ?? 1600}
                        height={activeItem.height ?? 1000}
                        sizes="(min-width: 1024px) 62vw, 100vw"
                        className={cn(
                          "w-full h-full transition-transform duration-500 group-hover:scale-[1.02]",
                          isPortraitPhoto
                            ? "object-contain bg-[#0A1733]"
                            : "object-cover object-center"
                        )}
                      />

                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-brand-navy/90 border border-white/15 px-3 py-1.5 text-xs font-medium text-white shadow-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Open fullscreen</span>
                      </span>
                    </button>
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-4 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-200/90">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center rounded bg-[#EEF4FB] border border-blue-200/80 px-2.5 py-1 font-display font-semibold text-brand-royal">
                      {getGalleryGroup(activeItem)}
                    </span>
                    <span className="font-display font-bold tabular-nums text-brand-navy">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredItems.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-navy leading-snug">
                      {activeItem.organization ?? "Professional Activity"}
                    </h3>
                    {activeItem.caption && (
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-1.5">
                        {activeItem.caption}
                      </p>
                    )}
                  </div>

                  {(activeItem.location || activeItem.date) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-600">
                      {activeItem.location && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                          <MapPin
                            className="w-3.5 h-3.5 text-brand-royal shrink-0"
                            aria-hidden="true"
                          />
                          <span>{activeItem.location}</span>
                        </span>
                      )}
                      {activeItem.date && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                          <Calendar
                            className="w-3.5 h-3.5 text-brand-royal shrink-0"
                            aria-hidden="true"
                          />
                          <span>{activeItem.date}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(event) =>
                        openLightbox(
                          safeIndex,
                          event.currentTarget,
                          "fullscreen_button"
                        )
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
                    >
                      <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>View Fullscreen</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => stepMoment(-1)}
                      aria-label="Previous gallery moment"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors shrink-0"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepMoment(1)}
                      aria-label="Next gallery moment"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors shrink-0"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-600">
                    Click any thumbnail below to switch preview, or click it again to zoom fullscreen.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-navy">
                  Contact Sheet ({filteredItems.length} moments)
                </p>

                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollStripBy(-480)}
                    aria-label="Scroll contact sheet left"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollStripBy(480)}
                    aria-label="Scroll contact sheet right"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy hover:bg-slate-50 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                ref={stripRef}
                role="region"
                aria-label="Gallery contact sheet filmstrip"
                className="no-scrollbar flex items-stretch gap-3 overflow-x-auto py-3 px-1 snap-x snap-mandatory"
              >
                {filteredItems.map((item, index) => {
                  const isSelected = index === safeIndex;
                  return (
                    <button
                      key={`${activeGroup}-${item.id}`}
                      ref={(el) => {
                        thumbRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={(event) => {
                        if (isSelected) {
                          openLightbox(
                            index,
                            event.currentTarget,
                            "active_thumbnail"
                          );
                        } else {
                          selectMoment(index, "thumbnail");
                        }
                      }}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Open fullscreen: ${item.caption ?? item.alt}`
                          : `Preview moment: ${item.caption ?? item.alt}`
                      }
                      className={cn(
                        "group relative shrink-0 w-[156px] sm:w-[178px] snap-start text-left rounded-lg overflow-hidden bg-white border transition-all duration-250 ease-out hover:z-20 focus-visible:z-20 sm:hover:scale-[1.1] motion-reduce:hover:scale-100",
                        isSelected
                          ? "border-brand-royal ring-2 ring-brand-royal/25 shadow-md"
                          : "border-slate-200/90 shadow-2xs hover:border-brand-navy hover:shadow-lg"
                      )}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width ?? 1200}
                          height={item.height ?? 900}
                          sizes="180px"
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          className={cn(
                            "absolute top-1.5 left-1.5 rounded px-1.5 py-0.5 text-[10px] font-display font-bold tabular-nums",
                            isSelected
                              ? "bg-brand-navy text-white"
                              : "bg-white/90 text-brand-navy"
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute top-1.5 right-1.5 inline-flex items-center justify-center w-5 h-5 rounded bg-brand-royal text-white"
                          >
                            <Maximize2 className="w-3 h-3" />
                          </span>
                        )}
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
                  );
                })}
              </div>
            </div>
          </div>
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
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => {
          setLightboxIndex(nextIndex);
          selectMoment(nextIndex);
        }}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
