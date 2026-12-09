"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Profile } from "@/types";

export interface HeroProps {
  profile: Profile;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ profile }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const [firstName, ...restName] = profile.name.split(" ");
  const lastName = restName.join(" ");

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-14 bg-[radial-gradient(ellipse_65%_55%_at_86%_18%,rgba(22,165,245,0.13),transparent_65%),radial-gradient(ellipse_50%_45%_at_8%_90%,rgba(8,102,198,0.08),transparent_60%)]"
    >
      <div className="max-w-container mx-auto w-full px-5 sm:px-8 lg:px-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 xl:gap-x-12 items-start lg:items-center">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end space-y-4">
            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0 }}
              className="text-sm sm:text-[15px] font-medium text-slate-600 tracking-wide"
            >
              {profile.title}
            </m.p>

            <m.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
              className="font-display text-[clamp(3.15rem,11vw,8.25rem)] font-bold uppercase tracking-tight leading-[0.88] text-brand-navy"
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
            <div className="relative mx-auto max-w-[360px] sm:max-w-[400px] lg:max-w-none lg:ml-auto lg:pr-4 lg:pb-4">
              <m.div
                aria-hidden="true"
                initial={{ opacity: 0, x: -10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
                style={prefersReducedMotion ? undefined : { y: frameY }}
                className="hidden sm:block absolute top-4 left-4 right-0 bottom-0 rounded-xl bg-brand-navy"
              />
              <m.div
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-200 aspect-[4/5] max-h-[65svh] lg:max-h-[580px] w-full"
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
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 400px, 92vw"
                    className="w-full h-full object-cover object-[center_14%]"
                  />
                </m.div>
              </m.div>
            </div>
          </m.div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start space-y-6 pt-1">
            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.16 }}
              className="font-display text-xl sm:text-2xl xl:text-[1.75rem] font-bold uppercase tracking-tight leading-[1.2] text-brand-navy"
            >
              <span>{profile.headline} </span>
              <span className="text-brand-royal">{profile.headlineHighlight}</span>
            </m.p>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[34rem]"
            >
              {profile.supportingCopy}
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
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
              className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1"
            >
              <Button href="#work" variant="primary" className="w-full sm:w-auto px-6">
                Explore My Work
              </Button>
              <Button href="#contact" variant="secondary" className="w-full sm:w-auto px-6">
                Let&apos;s Connect
              </Button>
            </m.div>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.44 }}
              className="pt-4 border-t border-slate-200 max-w-md flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="w-6 h-0.5 bg-brand-royal shrink-0"
              />
              <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-brand-navy">
                {profile.tagline}
              </p>
            </m.div>
          </div>
        </div>
      </div>

      {!prefersReducedMotion && (
        <div className="max-w-container mx-auto w-full px-5 sm:px-8 lg:px-10 pt-8 hidden lg:block [@media(max-height:700px)]:hidden motion-reduce:hidden">
          <a
            href="#expertise"
            className="group inline-flex items-center gap-3 text-xs font-display font-semibold uppercase tracking-[0.16em] text-slate-600 hover:text-brand-navy transition-colors"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="block w-10 group-hover:w-14 h-px bg-brand-navy/45 group-hover:bg-brand-royal transition-all duration-300"
            />
          </a>
        </div>
      )}
    </section>
  );
}
