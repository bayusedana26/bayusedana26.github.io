"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryItem } from "@/types";

export interface GalleryProps {
  items: GalleryItem[];
}

export function Gallery({ items }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPhoto = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <span id="beyond" className="sr-only" aria-hidden="true" />
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          headingId="gallery-heading"
          align="center"
          eyebrow="Professional Activity"
          title="Life in motion."
          uppercaseTitle
          intro="A collection of moments, experiences, collaborations, and everything in between."
        />

        {items.length > 0 ? (
          <div className="mt-12 sm:mt-14 columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
            {items.map((item, index) => {
              const hasDimensions = Boolean(item.width && item.height);

              return (
                <m.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                    delay: (index % 3) * 0.08,
                  }}
                  className="break-inside-avoid mb-4 sm:mb-6"
                >
                  <button
                    type="button"
                    onClick={(event) => openPhoto(index, event.currentTarget)}
                    aria-label={`Open photo: ${item.caption ?? item.alt}`}
                    className="group block w-full text-left rounded-lg overflow-hidden bg-white border border-slate-200 hover:border-brand-navy/40 transition-colors"
                  >
                    {item.crop === "tall" ? (
                      <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width ?? 1200}
                          height={item.height ?? 900}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : item.crop === "square" ? (
                      <div className="aspect-square w-full overflow-hidden bg-slate-100">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width ?? 1200}
                          height={item.height ?? 1200}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : hasDimensions ? (
                      <div className="w-full overflow-hidden bg-slate-100">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    {(item.organization || item.caption) && (
                      <div className="px-3.5 py-3 bg-white border-t border-slate-100 flex items-baseline justify-between gap-3">
                        <span className="text-xs font-medium text-brand-navy truncate">
                          {item.organization ?? item.caption}
                        </span>
                        {item.location && (
                          <span className="text-xs text-slate-500 shrink-0">
                            {item.location}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                </m.div>
              );
            })}
          </div>
        ) : (
          <div
            role="status"
            className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center"
          >
            <p className="text-sm text-slate-600">
              No gallery documentation items have been added yet.
            </p>
          </div>
        )}
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
