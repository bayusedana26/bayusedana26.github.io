import React from "react";
import { InstitutionalLogo } from "@/components/ui/InstitutionalLogo";
import { Marquee } from "@/components/ui/Marquee";
import { Partner } from "@/types";

export interface PartnersProps {
  partners: Partner[];
}

function PartnerRow({ item }: { item: Partner }) {
  const badgeAsset = item.iconLogo ?? item.logo;
  const isFullBleed =
    item.id === "itstep-academy" || item.id === "shopeepay";

  return (
    <li className="flex items-center gap-3.5">
      <InstitutionalLogo
        src={badgeAsset?.src}
        alt={item.name}
        width={badgeAsset?.width ?? 40}
        height={badgeAsset?.height ?? 40}
        className={isFullBleed ? "w-10 h-10 p-0" : "w-10 h-10 p-1"}
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-brand-navy leading-snug">
          {item.name}
        </p>
        <p className="text-xs text-slate-600 leading-snug mt-0.5">
          {item.context}
        </p>
      </div>
    </li>
  );
}

export function Partners({ partners }: PartnersProps) {
  const employers = partners.filter((p) => p.relationship === "employer");
  const trainingPartners = partners.filter(
    (p) => p.relationship === "training-partner"
  );
  const industryPartners = partners.filter(
    (p) => p.relationship === "industry-collaboration"
  );
  const institutionalAll = partners.filter(
    (p) => p.relationship === "institutional-engagement"
  );
  const topInstitutional = institutionalAll.filter((p) => p.featuredTop);
  const additionalInstitutional = institutionalAll.filter(
    (p) => !p.featuredTop
  );

  const marqueeRowOne = [...employers, ...trainingPartners, ...industryPartners];

  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-[#F1F5FA] border-y border-slate-200/90 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-royal">
              Organizations &amp; Record
            </p>
            <h2
              id="partners-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-navy mt-1"
            >
              Institutions &amp; collaborations
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Full-time employers, training partners, institutional workshops, and industry payment integrations.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Marquee
          items={marqueeRowOne}
          direction="left"
          label="Employers, training partners, and industry collaborations"
        />
        <Marquee
          items={institutionalAll}
          direction="right"
          label="Institutional engagements"
        />
      </div>

      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="rounded-xl bg-white border border-slate-200 border-t-2 border-t-brand-navy p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.13em] text-brand-navy">
                  Employers
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  {employers.length} official roles
                </span>
              </div>
              <ul className="space-y-3.5">
                {employers.map((item) => (
                  <PartnerRow key={item.id} item={item} />
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              <div className="rounded-xl bg-white border border-slate-200 border-t-2 border-t-brand-royal p-5 shadow-xs flex flex-col">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.13em] text-brand-royal mb-4">
                  Training Partners
                </h3>
                <ul className="space-y-3.5">
                  {trainingPartners.map((item) => (
                    <PartnerRow key={item.id} item={item} />
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 border-t-2 border-t-brand-electric p-5 shadow-xs flex flex-col">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.13em] text-brand-royal mb-4">
                  Industry Collaboration
                </h3>
                <ul className="space-y-3.5">
                  {industryPartners.map((item) => (
                    <PartnerRow key={item.id} item={item} />
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-white border border-slate-200 border-t-2 border-t-brand-royal p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.13em] text-brand-royal">
                    Institutional Engagements
                  </h3>
                  <span className="rounded bg-blue-50 border border-blue-200/80 px-2 py-0.5 text-[11px] font-semibold text-brand-royal">
                    Top 5 Highlights
                  </span>
                </div>
                <ul className="space-y-3.5">
                  {topInstitutional.map((item) => (
                    <PartnerRow key={item.id} item={item} />
                  ))}
                </ul>
              </div>

              {additionalInstitutional.length > 0 && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-brand-navy">
                      Additional sessions:{" "}
                    </span>
                    {additionalInstitutional.map((p) => p.name).join(", ")}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
