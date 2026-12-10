"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "Gallery" },
] as const;

const OBSERVED_IDS = [
  "home",
  "expertise",
  "work",
  "experience",
  "gallery",
  "contact",
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (pathname === "/" && y < 40) {
        setActiveId("home");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId("");
      return;
    }

    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    firstMobileLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-16 bg-brand-paper/90 backdrop-blur-md transition-colors duration-200 border-b",
        scrolled || mobileOpen ? "border-slate-200" : "border-transparent"
      )}
    >
      <div className="max-w-container mx-auto h-full px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        <a
          href="/#home"
          aria-label="Bayu Sedana, Develop with Bayu home"
          className="group inline-flex items-center gap-3 min-h-11"
        >
          <span className="inline-flex items-center justify-center h-9 sm:h-10 px-2 rounded-lg bg-white border border-slate-200/90 shadow-2xs shrink-0 transition-all duration-200 group-hover:border-brand-royal/50 group-hover:shadow-xs">
            <Image
              src="/images/brand/dwb-symbol-light.webp"
              alt="Develop with Bayu logo"
              width={240}
              height={107}
              priority
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[15px] sm:text-base font-bold leading-none tracking-tight text-brand-navy group-hover:text-brand-royal transition-colors">
              Bayu Sedana
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600 leading-none mt-1">
              Develop with Bayu
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === "/" && activeId === link.id;
            return (
              <a
                key={link.id}
                href={`/#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-brand-navy"
                    : "text-slate-600 hover:text-brand-navy"
                )}
              >
                {link.label}
                {isActive && (
                  <m.span
                    layoutId="nav-active-underline"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-brand-royal"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Button
            href="/#contact"
            variant="primary"
            aria-current={
              pathname === "/" && activeId === "contact" ? "true" : undefined
            }
            className="min-h-10 px-4 py-2 text-sm"
          >
            Contact
          </Button>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          className="lg:hidden inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-3 rounded-md border border-slate-300 bg-white text-brand-navy text-sm font-medium hover:border-brand-navy transition-colors"
        >
          {mobileOpen ? (
            <>
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {pathname === "/" && !prefersReducedMotion && (
        <m.div
          aria-hidden="true"
          data-reading-progress
          style={{ scaleX, transformOrigin: "0%" }}
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-brand-royal pointer-events-none"
        />
      )}

      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            key="mobile-nav-panel"
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-sm"
          >
            <div className="max-w-container mx-auto px-5 sm:px-8 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => {
                const isActive = pathname === "/" && activeId === link.id;
                return (
                  <a
                    key={link.id}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={`/#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between min-h-11 px-3 rounded-md text-base font-medium transition-colors",
                      isActive
                        ? "bg-slate-100 text-brand-royal"
                        : "text-brand-navy hover:bg-slate-50"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-brand-royal"
                      />
                    )}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-slate-200">
                <Button
                  href="/#contact"
                  variant="primary"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Contact
                </Button>
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
