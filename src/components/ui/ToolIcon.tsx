import React from "react";
import { Braces, CreditCard, Database } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import iconMap from "@/data/toolIcons.json";

type IconKey = keyof typeof iconMap;

const DARK_HEX_KEYS = new Set([
  "express",
  "nextjs",
  "pandas",
  "numpy",
  "yolo",
  "github",
]);

export interface ToolIconProps {
  name: string;
  size?: number;
  className?: string;
  onDark?: boolean;
}

export function ToolIcon({
  name,
  size = 18,
  className = "w-[18px] h-[18px]",
  onDark = false,
}: ToolIconProps) {
  const key = name.toLowerCase().replace(/[\s\-_.]/g, "");

  if (key === "tableau") {
    return <BrandIcon name="tableau" size={size} className={className} />;
  }

  if (key === "sql") {
    return (
      <Database
        width={size}
        height={size}
        className={className}
        style={{ color: onDark ? "#60A5FA" : "#0866C6" }}
        aria-hidden="true"
      />
    );
  }

  if (key === "restapi" || key === "api") {
    return (
      <Braces
        width={size}
        height={size}
        className={className}
        style={{ color: onDark ? "#38BDF8" : "#0866C6" }}
        aria-hidden="true"
      />
    );
  }

  if (key === "payment" || key === "fintech") {
    return (
      <CreditCard
        width={size}
        height={size}
        className={className}
        style={{ color: onDark ? "#38BDF8" : "#0866C6" }}
        aria-hidden="true"
      />
    );
  }

  const entry = iconMap[key as IconKey];
  if (!entry) return null;

  const fill =
    onDark && DARK_HEX_KEYS.has(key)
      ? "#E2E8F0"
      : onDark && (key === "postgresql" || key === "looker" || key === "appsscript")
        ? "#60A5FA"
        : entry.hex;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={entry.path} />
    </svg>
  );
}
