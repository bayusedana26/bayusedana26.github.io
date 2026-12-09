import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ToolsMarquee } from "@/components/ui/ToolsMarquee";
import { ExpertiseGroup, Profile, ToolItem } from "@/types";

export interface AboutExpertiseProps {
  profile: Profile;
  groups: ExpertiseGroup[];
  tools: ToolItem[];
}

export function AboutExpertise({
  profile,
  groups,
  tools,
}: AboutExpertiseProps) {
  const { about } = profile;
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
      aria-labelledby="about-heading"
      className="relative overflow-x-clip py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#FAFBFD] via-white to-[#F7FAFE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_12%_12%,rgba(8,102,198,0.06),transparent_62%),radial-gradient(ellipse_48%_40%_at_92%_82%,rgba(22,165,245,0.07),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 w-[440px] h-[340px] bg-tech-dots opacity-75 [mask-image:radial-gradient(ellipse_85%_85%_at_82%_18%,black_20%,transparent_75%)]"
      />
      <span id="about" className="sr-only" aria-hidden="true" />
      <span id="skills" className="sr-only" aria-hidden="true" />
      <div className="relative z-10 max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-12 border-b border-slate-200">
          <Reveal className="lg:col-span-7 space-y-3">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
              About &amp; Expertise
            </p>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-tight leading-[1.15] text-brand-navy"
            >
              {about.statement}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 space-y-2.5">
            <p className="text-base font-semibold text-brand-navy leading-relaxed">
              {about.approach}
            </p>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {about.summary}
            </p>
          </Reveal>
        </div>

        <div className="pt-10 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {aiGroup && (
              <Reveal className="lg:col-span-6 flex">
                <div className="relative w-full rounded-xl bg-brand-navy text-white overflow-hidden flex flex-col justify-between shadow-sm">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_85%_75%_at_85%_15%,black_15%,transparent_78%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="relative z-10 h-1 w-full bg-gradient-to-r from-brand-royal to-brand-electric"
                  />
                  <div className="relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
                          01 · Core Focus
                        </span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white mt-2">
                        {aiGroup.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mt-1.5">
                        {aiGroup.summary}
                      </p>

                      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {aiItems.map((item) => (
                          <div
                            key={item.name}
                            className="pt-3.5 border-t border-white/15"
                          >
                            <dt className="font-display text-sm sm:text-[15px] font-semibold text-white">
                              {item.name}
                            </dt>
                            <dd className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mt-0.5">
                              {item.evidence}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-xs text-slate-300">
                      <span className="font-display font-semibold uppercase tracking-[0.12em] text-brand-electric">
                        Applied AI Practice
                      </span>
                      <span>Hands-on workshops &amp; prototypes</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            <div className="lg:col-span-6 flex flex-col gap-5">
              {swGroup && (
                <Reveal delay={0.08} className="flex-1 flex">
                  <div className="w-full rounded-xl bg-[#F4F7FC] border border-slate-200 border-t-2 border-t-brand-royal p-6 sm:p-7">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
                      02 · Engineering
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-brand-navy mt-1">
                      {swGroup.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {swGroup.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5">
                      {swItems.map((item) => (
                        <div key={item.name} className="space-y-0.5">
                          <dt className="font-display text-sm font-semibold text-brand-navy">
                            {item.name}
                          </dt>
                          <dd className="text-xs text-slate-600 leading-relaxed">
                            {item.evidence}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              )}

              {productGroup && (
                <Reveal delay={0.14} className="flex-1 flex">
                  <div className="w-full rounded-xl bg-white border border-slate-200 border-t-2 border-t-brand-navy p-6 sm:p-7 shadow-2xs">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-navy">
                      03 · Product
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-brand-navy mt-1">
                      {productGroup.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {productGroup.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5">
                      {productItems.map((item) => (
                        <div key={item.name} className="space-y-0.5">
                          <dt className="font-display text-sm font-semibold text-brand-navy">
                            {item.name}
                          </dt>
                          <dd className="text-xs text-slate-600 leading-relaxed">
                            {item.evidence}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              )}
            </div>
          </div>

          <Reveal delay={0.18} className="mt-6 sm:mt-8">
            <ToolsMarquee tools={tools} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
