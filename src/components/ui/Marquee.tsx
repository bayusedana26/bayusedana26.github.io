import React from "react";
import Image from "next/image";
import { Partner } from "@/types";
import { cn } from "@/lib/utils";
import { TextMark } from "./TextMark";

export interface MarqueeProps {
  items: Partner[];
  direction?: "left" | "right";
  label: string;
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
  "untag-samarinda": "h-9 sm:h-11 max-w-[120px]",
  ashaedu: "h-9 sm:h-11 max-w-[120px]",
};

function MarqueeItem({
  partner,
  decorative,
}: {
  partner: Partner;
  decorative?: boolean;
}) {
  const tooltip = `${partner.name}: ${partner.context}`;
  const opticalSize =
    OPTICAL_LOGO_HEIGHT[partner.id] ??
    "h-8 sm:h-10 max-w-[155px] sm:max-w-[175px]";

  return (
    <li className="shrink-0 group/item" title={tooltip}>
      {partner.logo ? (
        <div className="flex items-center justify-center h-11 sm:h-12 px-1">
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
        <TextMark name={partner.name} title={tooltip} />
      )}
    </li>
  );
}

export function Marquee({
  items,
  direction = "left",
  label,
  className,
}: MarqueeProps) {
  const animationClass =
    direction === "right" ? "animate-marquee-reverse" : "animate-marquee";

  return (
    <div
      aria-label={label}
      className={cn(
        "overflow-hidden group py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]",
        className
      )}
    >
      <div
        data-marquee-track
        className={cn(
          "flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center motion-reduce:gap-y-5",
          animationClass
        )}
      >
        <ul className="flex shrink-0 items-center gap-x-10 sm:gap-x-14 pr-10 sm:pr-14 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4 motion-reduce:pr-0">
          {items.map((partner) => (
            <MarqueeItem key={partner.id} partner={partner} />
          ))}
        </ul>

        <ul
          aria-hidden="true"
          className="flex shrink-0 items-center gap-x-10 sm:gap-x-14 pr-10 sm:pr-14 motion-reduce:hidden"
        >
          {items.map((partner) => (
            <MarqueeItem
              key={`${partner.id}-dup`}
              partner={partner}
              decorative
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
