"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Certification } from "@/types";

export interface CertificateModalProps {
  items: Certification[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  returnFocusTo?: HTMLElement | null;
}

export function CertificateModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
  returnFocusTo,
}: CertificateModalProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const nextIdx = (activeIndex - 1 + items.length) % items.length;
    trackEvent("certificate_navigate", {
      cert_id: items[nextIdx].id,
      direction: "prev",
    });
    onNavigate(nextIdx);
  }, [activeIndex, items, onNavigate]);

  const goNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    const nextIdx = (activeIndex + 1) % items.length;
    trackEvent("certificate_navigate", {
      cert_id: items[nextIdx].id,
      direction: "next",
    });
    onNavigate(nextIdx);
  }, [activeIndex, items, onNavigate]);

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      const previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";

      const raf = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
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
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.cancelAnimationFrame(raf);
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

  return createPortal(
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <m.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-brand-navy/90 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto"
          >
            <div className="px-5 sm:px-7 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-brand-paper">
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                  Certificate {activeIndex + 1} / {items.length} · {current.issuer}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-brand-navy truncate mt-0.5"
                >
                  {current.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-slate-100 flex items-center justify-center">
              <Image
                src={current.image.src}
                alt={current.image.alt ?? current.title}
                width={current.image.width}
                height={current.image.height}
                className="max-h-[64svh] w-auto max-w-full object-contain rounded-lg border border-slate-200 bg-white shadow-sm"
              />
            </div>

            <div className="px-5 sm:px-7 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-slate-600 space-y-0.5">
                <p>
                  <span className="font-semibold text-brand-navy">Issued:</span>{" "}
                  {current.date}
                </p>
                {current.credentialId && (
                  <p>
                    <span className="font-semibold text-brand-navy">
                      Credential ID:
                    </span>{" "}
                    {current.credentialId}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {current.verifyUrl && (
                  <a
                    href={current.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("certificate_verify_click", {
                        cert_id: current.id,
                        cert_title: current.title,
                        issuer: current.issuer,
                        source: "modal",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
                  >
                    <span>Verify Online</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {items.length > 1 && (
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous certificate"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next certificate"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
