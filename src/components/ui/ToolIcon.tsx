import React from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import iconMap from "@/data/toolIcons.json";

type IconKey = keyof typeof iconMap;

export interface ToolIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function ToolIcon({
  name,
  size = 18,
  className = "w-[18px] h-[18px]",
}: ToolIconProps) {
  const key = name.toLowerCase().replace(/[\s\-_.]/g, "");

  if (key === "tableau") {
    return <BrandIcon name="tableau" size={size} className={className} />;
  }

  const entry = iconMap[key as IconKey];
  if (!entry) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={entry.hex}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={entry.path} />
    </svg>
  );
}
