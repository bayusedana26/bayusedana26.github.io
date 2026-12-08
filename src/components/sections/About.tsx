import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Profile } from "@/types";

export interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  const { about } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7 space-y-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
              About
            </p>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] text-brand-navy"
            >
              {about.statement}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:pt-8 space-y-4">
            <p className="text-base sm:text-lg font-medium text-brand-navy leading-relaxed">
              {about.approach}
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              {about.summary}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-16 border-t border-slate-200">
          {about.pillars.map((pillar, index) => (
            <Reveal
              key={pillar.number}
              delay={index * 0.06}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-8 border-b border-slate-200 items-baseline"
            >
              <span className="md:col-span-2 font-display text-sm font-bold tracking-wider text-brand-royal">
                {pillar.number}
              </span>
              <h3 className="md:col-span-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-navy">
                {pillar.title}
              </h3>
              <p className="md:col-span-6 text-base text-slate-600 leading-relaxed">
                {pillar.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
