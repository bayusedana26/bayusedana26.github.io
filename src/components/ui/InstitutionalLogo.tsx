"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface InstitutionalLogoProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

function getInitials(label: string): string {
  const words = label
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export const InstitutionalLogo: React.FC<InstitutionalLogoProps> = ({
  src,
  alt,
  width = 48,
  height = 48,
  className = "w-11 h-11 p-1.5",
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "flex items-center justify-center rounded-lg bg-slate-100 text-brand-navy border border-slate-200 font-display text-xs font-bold tracking-tight shrink-0",
          className
        )}
      >
        {getInitials(alt)}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-lg bg-white border border-slate-200 shrink-0 overflow-hidden",
        className
      )}
      title={alt}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-full object-contain"
        onError={() => setHasError(true)}
      />
    </div>
  );
};
