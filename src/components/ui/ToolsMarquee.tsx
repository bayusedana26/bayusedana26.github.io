import React from "react";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { ToolItem } from "@/types";
import { cn } from "@/lib/utils";

export interface ToolsMarqueeProps {
  tools: ToolItem[];
}

function ToolRow({
  items,
  direction,
  label,
}: {
  items: ToolItem[];
  direction: "ltr" | "rtl";
  label: string;
}) {
  const animClass =
    direction === "ltr" ? "animate-tools-ltr" : "animate-tools-rtl";
  const copiesPerHalf = [0, 1] as const;

  const renderHalf = (halfIndex: number) => (
    <div
      key={`half-${halfIndex}`}
      aria-hidden={halfIndex > 0 ? true : undefined}
      className={cn(
        "flex shrink-0 items-center",
        halfIndex > 0 && "motion-reduce:hidden"
      )}
    >
      {copiesPerHalf.map((copyIndex) => {
        const isPrimary = halfIndex === 0 && copyIndex === 0;
        return (
          <ul
            key={`copy-${halfIndex}-${copyIndex}`}
            aria-hidden={!isPrimary ? true : undefined}
            className={cn(
              "flex shrink-0 items-center gap-3 pr-3",
              isPrimary
                ? "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
                : "motion-reduce:hidden"
            )}
          >
            {items.map((tool) => (
              <li
                key={`${halfIndex}-${copyIndex}-${tool.name}`}
                className="inline-flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-brand-navy whitespace-nowrap shadow-2xs transition-colors hover:border-brand-royal/50"
              >
                {tool.icon && <ToolIcon name={tool.icon} size={18} />}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );

  return (
    <div
      aria-label={label}
      className="overflow-hidden group py-1.5 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:[mask-image:none]"
    >
      <div
        data-tools-marquee
        className={cn(
          "flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center motion-reduce:gap-y-2.5",
          animClass
        )}
      >
        {renderHalf(0)}
        {renderHalf(1)}
      </div>
    </div>
  );
}

export function ToolsMarquee({ tools }: ToolsMarqueeProps) {
  const engineeringTools = tools.filter((t) => t.group === "engineering");
  const aiDataTools = tools.filter((t) => t.group === "ai-data");

  return (
    <div className="rounded-xl bg-[#F1F5FA] border border-slate-200/90 py-5 sm:py-6 space-y-2">
      <div className="px-5 sm:px-6 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-navy">
          Tools &amp; Stack I Work With
        </h3>
        <p className="text-xs text-slate-600">
          Hover any row to pause
        </p>
      </div>
      <ToolRow
        items={engineeringTools}
        direction="ltr"
        label="Software engineering and database stack"
      />
      <ToolRow
        items={aiDataTools}
        direction="rtl"
        label="AI, computer vision, and data analytics stack"
      />
    </div>
  );
}
