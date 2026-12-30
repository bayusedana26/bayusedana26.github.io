"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { GalleryItem } from "@/types";

export interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  returnFocusTo?: HTMLElement | null;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  returnFocusTo,
}: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wasOpen = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const nextIdx = (activeIndex - 1 + items.length) % items.length;
    setDirection(-1);
    trackEvent("gallery_lightbox_navigate", {
      item_id: items[nextIdx].id,
      direction: "prev",
    });
    onNavigate(nextIdx);
  }, [activeIndex, items, onNavigate]);

  const goNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const nextIdx = (activeIndex + 1) % items.length;
    setDirection(1);
    trackEvent("gallery_lightbox_navigate", {
      item_id: items[nextIdx].id,
      direction: "next",
    });
    onNavigate(nextIdx);
  }, [activeIndex, items, onNavigate]);

  // Preload adjacent gallery photos while lightbox is open for instant stepping.
  useEffect(() => {
    if (!isOpen || activeIndex === null || items.length < 2) return;
    const prevSrc = items[(activeIndex - 1 + items.length) % items.length]?.src;
    const nextSrc = items[(activeIndex + 1) % items.length]?.src;
    for (const src of [prevSrc, nextSrc]) {
      if (src) {
        const preload = new window.Image();
        preload.src = src;
      }
    }
  }, [isOpen, activeIndex, items]);

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      const previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";

      const focusTimer = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          goPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goNext();
        } else if (event.key === "Tab" && dialogRef.current) {
          const focusable = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
            )
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey) {
            if (document.activeElement === first) {
              event.preventDefault();
              last.focus();
            }
          } else if (document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);

      return () => {
        window.cancelAnimationFrame(focusTimer);
        window.removeEventListener("keydown", onKeyDown);
        document.documentElement.style.overflow = previousOverflow;
      };
    }

    if (wasOpen.current) {
      wasOpen.current = false;
      returnFocusTo?.focus();
    }
  }, [isOpen, onClose, goPrev, goNext, returnFocusTo]);

  if (!mounted) return null;

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(dx) > 50) {
      if (dx > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const slideOffset = prefersReducedMotion ? 0 : 28;

  return createPortal(
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <m.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-brand-navy/95 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-full max-w-6xl mx-auto h-full flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <span
                data-lightbox-counter
                className="font-display text-sm font-medium tracking-wide text-slate-300 tabular-nums"
              >
                {activeIndex + 1} / {items.length}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={current.id}
                  initial={{
                    opacity: 0,
                    x: direction * slideOffset,
                    scale: 0.985,
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    x: -direction * slideOffset,
                    scale: 0.985,
                  }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center max-h-full max-w-full"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    width={current.width ?? 1600}
                    height={current.height ?? 1000}
                    className="max-h-[68svh] sm:max-h-[76svh] w-auto max-w-full object-contain rounded-lg"
                  />
                </m.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3 border-t border-white/15 text-white">
              <div className="min-w-0 space-y-1">
                {current.caption && (
                  <p className="font-display text-base sm:text-lg font-semibold text-white leading-snug">
                    {current.caption}
                  </p>
                )}
                {(current.organization || current.location || current.date) && (
                  <p className="text-sm text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {current.organization && <span>{current.organization}</span>}
                    {current.organization && current.location && (
                      <span aria-hidden="true">·</span>
                    )}
                    {current.location && <span>{current.location}</span>}
                    {current.date && (
                      <>
                        {(current.organization || current.location) && (
                          <span aria-hidden="true">·</span>
                        )}
                        <span>{current.date}</span>
                      </>
                    )}
                  </p>
                )}
              </div>

              {items.length > 1 && (
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="inline-flex items-center justify-center gap-1.5 min-w-11 min-h-11 px-3.5 rounded-md border border-white/25 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    <span className="sm:hidden">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="inline-flex items-center justify-center gap-1.5 min-w-11 min-h-11 px-3.5 rounded-md border border-white/25 bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                  >
                    <span className="sm:hidden">Next</span>
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
