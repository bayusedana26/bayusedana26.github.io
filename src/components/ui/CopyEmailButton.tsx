"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface CopyEmailButtonProps {
  email: string;
  tone?: "light" | "dark";
  label?: string;
  trackingLocation?: "contact_section" | "footer";
  className?: string;
}

export function CopyEmailButton({
  email,
  tone = "dark",
  label,
  trackingLocation,
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      try {
        const area = document.createElement("textarea");
        area.value = email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      trackEvent("copy_email", {
        location:
          trackingLocation ?? (tone === "dark" ? "contact_section" : "footer"),
      });
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const isDark = tone === "dark";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy email address ${email}`}
      className={cn(
        "inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200",
        isDark
          ? "border border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
          : "border border-slate-200 bg-brand-paper text-brand-navy hover:border-brand-navy hover:bg-white",
        className
      )}
    >
      {copied ? (
        <>
          <Check
            className={cn(
              "w-4 h-4 shrink-0",
              isDark ? "text-brand-electric" : "text-emerald-700"
            )}
            aria-hidden="true"
          />
          <span aria-live="polite">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{label ?? "Copy email"}</span>
        </>
      )}
    </button>
  );
}
