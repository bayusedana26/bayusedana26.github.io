import React from "react";
import Image from "next/image";
import { Partner } from "@/types";
import { cn } from "@/lib/utils";
import { TextMark } from "./TextMark";

export interface MarqueeProps {
  items: Partner[];
  direction?: "left" | "right";
  label: string;
  compact?: boolean;
  className?: string;
}

const OPTICAL_LOGO_HEIGHT: Record<string, string> = {
  indofun: "h-11 sm:h-12 max-w-[140px]",
  glints: "h-9 sm:h-11 max-w-[145px]",
  belajarlagi: "h-7 sm:h-8 max-w-[165px]",
  "itstep-academy": "h-9 sm:h-10 max-w-[100px] rounded",
  shopeepay: "h-9 sm:h-10 max-w-[100px] rounded",
  dana: "h-7 sm:h-8 max-w-[140px]",
  "bank-indonesia": "h-7 sm:h-9 max-w-[185px]",
  "asosiasi-ai-indonesia": "h-8 sm:h-10 max-w-[180px]",
  "binus-university": "h-9 sm:h-11 max-w-[155px]",
  "universitas-terbuka": "h-9 sm:h-11 max-w-[145px]",
  "universitas-trisakti": "h-9 sm:h-11 max-w-[140px]",
  "unika-atma-jaya": "h-8 sm:h-10 max-w-[170px]",
  "pusdiklat-tni": "h-9 sm:h-11 max-w-[120px]",
  "universitas-ciputra": "h-9 sm:h-11 max-w-[130px]",
  "untag-samarinda": "h-9 sm:h-11 max-w-[120px]",
  ashaedu: "h-9 sm:h-11 max-w-[120px]",
};

const COMPACT_OPTICAL_LOGO_HEIGHT: Record<string, string> = {
  indofun: "h-8 sm:h-9 max-w-[115px]",
  glints: "h-7 sm:h-8 max-w-[120px]",
  belajarlagi: "h-5 sm:h-6 max-w-[130px]",
  "itstep-academy": "h-7 sm:h-8 max-w-[80px] rounded",
  shopeepay: "h-7 sm:h-8 max-w-[80px] rounded",
  dana: "h-5 sm:h-6 max-w-[115px]",
  "bank-indonesia": "h-6 sm:h-7 max-w-[150px]",
  "asosiasi-ai-indonesia": "h-6 sm:h-7 max-w-[145px]",
  "binus-university": "h-7 sm:h-8 max-w-[125px]",
  "universitas-terbuka": "h-7 sm:h-8 max-w-[115px]",
  "universitas-trisakti": "h-7 sm:h-8 max-w-[110px]",
  "unika-atma-jaya": "h-6 sm:h-7 max-w-[135px]",
  "pusdiklat-tni": "h-7 sm:h-8 max-w-[95px]",
  "universitas-ciputra": "h-7 sm:h-8 max-w-[100px]",
  "untag-samarinda": "h-7 sm:h-8 max-w-[95px]",
  ashaedu: "h-7 sm:h-8 max-w-[95px]",
};

function MarqueeItem({
  partner,
  decorative,
  compact,
}: {
  partner: Partner;
  decorative?: boolean;
  compact?: boolean;
}) {
  const tooltip = `${partner.name}: ${partner.context}`;
  const sizeTable = compact ? COMPACT_OPTICAL_LOGO_HEIGHT : OPTICAL_LOGO_HEIGHT;
  const opticalSize =
    sizeTable[partner.id] ??
    (compact
      ? "h-6 sm:h-7 max-w-[125px]"
      : "h-8 sm:h-10 max-w-[155px] sm:max-w-[175px]");

  return (
    <li className="shrink-0 group/item" title={tooltip}>
      {partner.logo ? (
        <div
          className={cn(
            "flex items-center justify-center",
            compact ? "h-8 sm:h-9 px-0.5" : "h-11 sm:h-12 px-1"
          )}
        >
          <Image
            src={partner.logo.src}
            alt={decorative ? "" : partner.name}
            width={partner.logo.width}
            height={partner.logo.height}
            loading="eager"
            className={cn(
              "w-auto object-contain grayscale opacity-65 transition duration-300 group-hover/item:grayscale-0 group-hover/item:opacity-100",
              opticalSize
            )}
          />
        </div>
      ) : (
        <TextMark
          name={partner.name}
          title={tooltip}
          className={compact ? "h-7 sm:h-8 text-xs sm:text-sm" : undefined}
        />
      )}
    </li>
  );
}

export function Marquee({
  items,
  direction = "left",
  label,
  compact = false,
  className,
}: MarqueeProps) {
  const animationClass =
    direction === "right" ? "animate-marquee-reverse" : "animate-marquee";
  const copiesPerHalf = [0, 1, 2] as const;

  const listSpacing = compact
    ? "gap-x-8 sm:gap-x-11 pr-8 sm:pr-11"
    : "gap-x-10 sm:gap-x-14 pr-10 sm:pr-14";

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
              "flex shrink-0 items-center",
              listSpacing,
              isPrimary
                ? "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-3 motion-reduce:pr-0"
                : "motion-reduce:hidden"
            )}
          >
            {items.map((partner) => (
              <MarqueeItem
                key={`${halfIndex}-${copyIndex}-${partner.id}`}
                partner={partner}
                decorative={!isPrimary}
                compact={compact}
              />
            ))}
          </ul>
        );
      })}
    </div>
  );

  return (
    <div
      aria-label={label}
      className={cn(
        "overflow-hidden group [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]",
        compact ? "py-0.5" : "py-2",
        className
      )}
    >
      <div
        data-marquee-track
        className={cn(
          "flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center motion-reduce:gap-y-4",
          animationClass
        )}
      >
        {renderHalf(0)}
        {renderHalf(1)}
      </div>
    </div>
  );
}
