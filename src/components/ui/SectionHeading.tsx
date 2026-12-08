import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  headingId?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  uppercaseTitle?: boolean;
  className?: string;
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  uppercaseTitle = false,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "space-y-3",
        isCentered ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "font-display text-xs font-semibold uppercase tracking-[0.14em]",
            isDark ? "text-brand-electric" : "text-brand-royal"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className={cn(
          "font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08]",
          isDark ? "text-white" : "text-brand-navy",
          uppercaseTitle && "uppercase"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "text-base sm:text-[17px] leading-relaxed",
            isDark ? "text-slate-300" : "text-slate-600",
            isCentered && "mx-auto"
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
