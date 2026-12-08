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

function MarqueeItem({
  partner,
  decorative,
}: {
  partner: Partner;
  decorative?: boolean;
}) {
  const tooltip = `${partner.name}: ${partner.context}`;

  return (
    <li className="shrink-0 group/item" title={tooltip}>
      {partner.logo ? (
        <div className="flex items-center justify-center h-9 sm:h-11 px-1">
          <Image
            src={partner.logo.src}
            alt={decorative ? "" : partner.name}
            width={partner.logo.width}
            height={partner.logo.height}
            loading="eager"
            className="h-8 sm:h-10 w-auto max-w-[155px] sm:max-w-[175px] object-contain grayscale opacity-65 transition duration-300 group-hover/item:grayscale-0 group-hover/item:opacity-100"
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
