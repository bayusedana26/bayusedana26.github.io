import React from "react";
import { Marquee } from "@/components/ui/Marquee";
import { Partner, PartnerRelationship } from "@/types";

export interface PartnersProps {
  partners: Partner[];
}

const RELATIONSHIP_COLUMNS: {
  key: PartnerRelationship;
  label: string;
}[] = [
  { key: "employer", label: "Employers" },
  { key: "training-partner", label: "Training partners" },
  { key: "institutional-engagement", label: "Institutional engagements" },
  { key: "industry-collaboration", label: "Industry collaboration" },
];

export function Partners({ partners }: PartnersProps) {
  const rowOne = partners.filter(
    (p) =>
      p.relationship === "employer" ||
      p.relationship === "industry-collaboration" ||
      p.relationship === "training-partner"
  );

  const rowTwo = partners.filter(
    (p) => p.relationship === "institutional-engagement"
  );

  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-white border-y border-slate-200 py-14 sm:py-16 lg:py-20"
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
            Employment history, training partners, institutional speaking or assessment engagements, and payment integrations.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Marquee
          items={rowOne}
          direction="left"
          label="Employers, training partners, and industry collaborations"
        />
        <Marquee
          items={rowTwo}
          direction="right"
          label="Institutional engagements"
        />
      </div>

      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 mt-10 pt-8 border-t border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {RELATIONSHIP_COLUMNS.map((col) => {
            const list = partners.filter((p) => p.relationship === col.key);
            return (
              <div key={col.key} className="space-y-3">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand-royal">
                  {col.label}
                </h3>
                <ul className="space-y-2.5">
                  {list.map((item) => (
                    <li key={item.id} className="text-sm leading-snug">
                      <span className="font-medium text-brand-navy">
                        {item.name}
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        {item.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
