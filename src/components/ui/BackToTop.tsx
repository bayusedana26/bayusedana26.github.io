"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const distFromBottom =
        document.documentElement.scrollHeight - (y + window.innerHeight);
      setVisible(y > 650 && distFromBottom > 220);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleClick = () => {
    trackEvent("nav_click", {
      item: "back_to_top",
      location: "floating_button",
    });
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          key="back-to-top"
          type="button"
          onClick={handleClick}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center justify-center w-11 h-11 rounded-md bg-brand-navy text-white border border-white/20 shadow-md hover:bg-brand-royal transition-colors"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
