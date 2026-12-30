"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { PartnersDock } from "@/components/sections/PartnersDock";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { Partner, Profile } from "@/types";

export interface HeroProps {
  profile: Profile;
  partners: Partner[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ profile, partners }: HeroProps) {
  const heroTopRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroTopRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const [firstName, ...restName] = profile.name.split(" ");
  const lastName = restName.join(" ");

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-slate-200/90 bg-brand-paper bg-[radial-gradient(ellipse_65%_55%_at_86%_14%,rgba(22,165,245,0.14),transparent_60%),radial-gradient(ellipse_50%_45%_at_8%_62%,rgba(8,102,198,0.09),transparent_58%)] lg:min-h-[min(calc(100svh-4rem),860px)] lg:flex lg:flex-col"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_80%_75%_at_52%_28%,black_32%,transparent_84%)]"
      />
      <div
        ref={heroTopRef}
        className="relative z-10 max-w-container mx-auto w-full px-5 sm:px-8 lg:px-10 pt-6 pb-7 sm:pt-7 sm:pb-8 lg:py-3.5 xl:py-5 lg:flex-1 lg:flex lg:items-center"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-10 xl:gap-x-12 items-start lg:items-center">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end space-y-2">
            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0 }}
              className="text-xs sm:text-sm font-medium text-slate-600 tracking-wide"
            >
              {profile.title}
            </m.p>

            <m.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
              className="font-display text-[clamp(2.65rem,5.4vw,4.5rem)] font-bold uppercase tracking-tight leading-[0.88] text-brand-navy"
            >
              <span className="block">{firstName}</span>
              <span className="block">{lastName}</span>
            </m.h1>
          </div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.14 }}
            className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 w-full"
          >
            <div className="relative mx-auto max-w-[300px] sm:max-w-[330px] lg:max-w-[272px] xl:max-w-[310px] lg:ml-auto lg:pr-3.5 lg:pb-3.5">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none hidden lg:block absolute -top-5 -right-5 w-24 h-24 bg-tech-dots opacity-80"
              />
              <m.div
                aria-hidden="true"
                initial={{ opacity: 0, x: -10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
                style={prefersReducedMotion ? undefined : { y: frameY }}
                className="hidden sm:block absolute top-3 left-3 right-0 bottom-0 rounded-xl bg-brand-navy"
              />
              <m.div
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-200 aspect-[4/5] max-h-[52svh] lg:max-h-[325px] xl:max-h-[370px] w-full"
              >
                <m.div
                  initial={
                    prefersReducedMotion ? false : { scale: 1.05, opacity: 0.9 }
                  }
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.95, ease: EASE, delay: 0.16 }}
                  className="w-full h-full"
                >
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt ?? profile.name}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    priority
                    sizes="(min-width: 1280px) 310px, (min-width: 1024px) 285px, (min-width: 640px) 330px, 85vw"
                    className="w-full h-full object-cover object-[center_14%]"
                  />
                </m.div>
              </m.div>
            </div>
          </m.div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start space-y-3 pt-0.5">
            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.16 }}
              className="font-display text-lg sm:text-xl xl:text-[1.35rem] font-bold uppercase tracking-tight leading-[1.2] text-brand-navy"
            >
              <span>{profile.headline} </span>
              <span className="text-brand-royal">{profile.headlineHighlight}</span>
            </m.p>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
              className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[33rem]"
            >
              {profile.supportingCopy}
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-slate-600"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-navy">
                <MapPin className="w-4 h-4 text-brand-royal shrink-0" aria-hidden="true" />
                <span>Based in {profile.location}</span>
              </span>

              {profile.availability.show && (
                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0"
                  />
                  <span>{profile.availability.label}</span>
                </span>
              )}
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.36 }}
              className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-0.5"
            >
              <Button
                href="#work"
                variant="primary"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "explore_work",
                    destination: "#work",
                  })
                }
                className="w-full sm:w-auto px-5"
              >
                Explore My Work
              </Button>
              <Button
                href="#contact"
                variant="secondary"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "lets_connect",
                    destination: "#contact",
                  })
                }
                className="w-full sm:w-auto px-5"
              >
                Let&apos;s Connect
              </Button>
            </m.div>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.44 }}
              className="pt-2.5 border-t border-slate-200 max-w-md flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="w-6 h-0.5 bg-brand-royal shrink-0"
              />
              <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-navy">
                <span className="text-brand-royal">Develop with Bayu</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span>{profile.tagline}</span>
              </p>
            </m.div>
          </div>
        </div>
      </div>

      <PartnersDock partners={partners} />
    </section>
  );
}
