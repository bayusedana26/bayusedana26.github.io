import React from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExpertiseGroup, ToolItem } from "@/types";

export interface ExpertiseProps {
  groups: ExpertiseGroup[];
  tools: ToolItem[];
}

export function Expertise({ groups, tools }: ExpertiseProps) {
  const aiGroup = groups.find((g) => g.id === "artificial-intelligence");
  const swGroup = groups.find((g) => g.id === "software-engineering");
  const productGroup = groups.find((g) => g.id === "product-digital-solutions");

  const aiItems = aiGroup?.items.filter((item) => item.confirmed) ?? [];
  const swItems = swGroup?.items.filter((item) => item.confirmed) ?? [];
  const productItems =
    productGroup?.items.filter((item) => item.confirmed) ?? [];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="py-16 sm:py-24 lg:py-28 bg-white border-y border-slate-200"
    >
      <span id="skills" className="sr-only" aria-hidden="true" />
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="expertise-heading"
            eyebrow="Expertise & Capabilities"
            title="Where engineering meets applied AI"
            intro="Capabilities grounded in production backend work, technical consulting, data analytics, and institutional AI training."
          />
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {aiGroup && (
            <Reveal className="lg:col-span-7 lg:row-span-2 flex">
              <div className="w-full rounded-xl bg-brand-navy text-white p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
                    Primary Focus
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2">
                    {aiGroup.title}
                  </h3>
                  <p className="text-base text-slate-300 leading-relaxed mt-3 max-w-xl">
                    {aiGroup.summary}
                  </p>

                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                    {aiItems.map((item) => (
                      <div
                        key={item.name}
                        className="pt-5 border-t border-white/15 space-y-2"
                      >
                        <dt className="font-display text-base font-semibold text-white">
                          {item.name}
                        </dt>
                        <dd className="text-sm text-slate-300 leading-relaxed">
                          {item.evidence}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
                    Applied AI Instruction &amp; Assessment
                  </p>
                  <p className="text-sm text-slate-300 sm:text-right max-w-md">
                    Instructor and BNSP competency assessor at Asosiasi AI Indonesia for corporate and university cohorts.
                  </p>
                </div>
              </div>
            </Reveal>
          )}

          {swGroup && (
            <Reveal delay={0.08} className="lg:col-span-5 flex">
              <div className="w-full rounded-xl bg-brand-paper border border-slate-200 p-7 sm:p-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-navy">
                  {swGroup.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2">
                  {swGroup.summary}
                </p>

                <dl className="mt-6 divide-y divide-slate-200">
                  {swItems.map((item) => (
                    <div key={item.name} className="py-3 first:pt-0 last:pb-0">
                      <dt className="font-display text-sm font-semibold text-brand-navy">
                        {item.name}
                      </dt>
                      <dd className="text-sm text-slate-600 leading-relaxed mt-0.5">
                        {item.evidence}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          )}

          {productGroup && (
            <Reveal delay={0.14} className="lg:col-span-5 flex">
              <div className="w-full rounded-xl bg-white border border-slate-200 p-7 sm:p-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-navy">
                  {productGroup.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-2">
                  {productGroup.summary}
                </p>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                  {productItems.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <dt className="font-display text-sm font-semibold text-brand-navy">
                        {item.name}
                      </dt>
                      <dd className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.evidence}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.18} className="mt-10 sm:mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 shrink-0">
              Tools I work with
            </h3>
            <ul className="flex flex-wrap items-center gap-2.5">
              {tools.map((tool) => (
                <li
                  key={tool.name}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-brand-paper px-3.5 py-2 text-sm font-medium text-brand-navy"
                >
                  {tool.icon && (
                    <BrandIcon
                      name={tool.icon}
                      size={16}
                      className="w-4 h-4 shrink-0"
                    />
                  )}
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
