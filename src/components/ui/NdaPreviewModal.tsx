"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { Lock, MessageSquare, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Project } from "@/types";

export interface NdaPreviewModalProps {
  project: Project | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

export function NdaPreviewModal({
  project,
  onClose,
  returnFocusTo,
}: NdaPreviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const isOpen = project !== null;

  useEffect(() => {
    setMounted(true);
  }, []);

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
  }, [isOpen, onClose, returnFocusTo]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <m.div
          key="nda-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-brand-navy/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="nda-modal-title"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden my-auto"
          >
            <div className="px-5 sm:px-7 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-brand-paper">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-red-600 shrink-0"
                  />
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>NDA · Restricted</span>
                </span>
                <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                  {project.category}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close NDA preview"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-brand-navy hover:border-brand-navy transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <h3
                  id="nda-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-navy"
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2">
                  {project.description}
                </p>
              </div>

              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={project.image.src}
                  alt={project.image.alt ?? project.title}
                  width={project.image.width}
                  height={project.image.height}
                  className="w-full h-auto max-h-[48svh] object-contain mx-auto bg-slate-100"
                />
              </div>

              <div className="rounded-lg border border-red-200 bg-red-50/70 px-4 py-3.5 text-sm text-red-800 leading-relaxed">
                <p className="font-semibold text-red-900">
                  Confidentiality Notice
                </p>
                <p className="mt-1 text-red-800">
                  Full proposal slides, pricing terms, and internal figures are protected under a Non-Disclosure Agreement (NDA). A high-level verbal walkthrough of my role and coordination scope is available during direct discussions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-slate-200 bg-brand-paper px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href="#contact"
                    onClick={() => {
                      trackEvent("cta_click", {
                        label: "nda_discuss_scope",
                        destination: "#contact",
                      });
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md bg-brand-navy text-white text-sm font-medium hover:bg-brand-royal transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Discuss Scope</span>
                  </a>
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
