import React from "react";
import { cn } from "@/lib/utils";

export interface TextMarkProps {
  name: string;
  title?: string;
  className?: string;
}

export function TextMark({ name, title, className }: TextMarkProps) {
  return (
    <span
      title={title ?? name}
      className={cn(
        "inline-flex items-center h-8 sm:h-10 font-display text-sm sm:text-base font-semibold tracking-tight text-slate-600 whitespace-nowrap transition-colors duration-200 hover:text-brand-navy",
        className
      )}
    >
      {name}
    </span>
  );
}
