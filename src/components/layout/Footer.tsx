import React from "react";
import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { gaDataProps } from "@/lib/analytics";
import { ProfileContacts } from "@/types";

export interface FooterProps {
  name?: string;
  title?: string;
  contacts?: ProfileContacts;
}

const DEFAULT_CONTACTS: ProfileContacts = {
  whatsapp: "https://wa.me/6281369075494",
  email: "bayusedana26@gmail.com",
  linkedin: "https://www.linkedin.com/in/bayusedana/",
  github: "https://github.com/bayusedana26",
  medium: "https://medium.com/@bayusedana26",
  tableau: "https://public.tableau.com/app/profile/bayusedana/vizzes",
};

export function Footer({
  name = "Bayu Sedana",
  title = "Software Engineer · Product Thinker · AI Specialist",
  contacts = DEFAULT_CONTACTS,
}: FooterProps) {
  const year = new Date().getFullYear();

  const socialLinks: {
    href: string;
    label: string;
    channel: "whatsapp" | "email" | "linkedin" | "github" | "medium" | "tableau";
    external: boolean;
    icon: React.ReactNode;
  }[] = [
    {
      href: contacts.whatsapp,
      label: "WhatsApp",
      channel: "whatsapp",
      external: true,
      icon: <BrandIcon name="whatsapp" size={18} className="w-[18px] h-[18px]" />,
    },
    {
      href: `mailto:${contacts.email}`,
      label: `Email ${contacts.email}`,
      channel: "email",
      external: false,
      icon: <Mail className="w-[18px] h-[18px] text-brand-navy" aria-hidden="true" />,
    },
    {
      href: contacts.linkedin,
      label: "LinkedIn",
      channel: "linkedin",
      external: true,
      icon: <BrandIcon name="linkedin" size={18} className="w-[18px] h-[18px]" />,
    },
    {
      href: contacts.github,
      label: "GitHub",
      channel: "github",
      external: true,
      icon: <BrandIcon name="github" size={18} className="w-[18px] h-[18px] text-brand-navy" />,
    },
    {
      href: contacts.medium,
      label: "Medium",
      channel: "medium",
      external: true,
      icon: <BrandIcon name="medium" size={18} className="w-[18px] h-[18px] text-brand-navy" />,
    },
    {
      href: contacts.tableau,
      label: "Tableau Public",
      channel: "tableau",
      external: true,
      icon: <BrandIcon name="tableau" size={18} className="w-[18px] h-[18px]" />,
    },
  ];

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <Image
              src="/images/brand/dwb-symbol-light.webp"
              alt="Develop with Bayu logo"
              width={240}
              height={107}
              className="h-9 w-auto object-contain shrink-0"
            />
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <p className="font-display text-lg font-bold tracking-tight text-brand-navy">
                  {name}
                </p>
                <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand-royal">
                  Develop with Bayu
                </span>
              </div>
              <p className="text-sm text-slate-600">{title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CopyEmailButton
              email={contacts.email}
              tone="light"
              label={contacts.email}
              trackingLocation="footer"
              className="text-xs sm:text-sm"
            />
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                title={item.label}
                {...gaDataProps("contact_click", {
                  channel: item.channel,
                  location: "footer",
                })}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 bg-brand-paper hover:border-brand-navy hover:bg-white transition-colors"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-slate-600">
          <p>&copy; {year} {name} · Develop with Bayu. All rights reserved.</p>
          <a
            href="/#home"
            {...gaDataProps("nav_click", {
              item: "back_to_top",
              location: "footer",
            })}
            className="inline-flex items-center gap-1.5 min-h-11 font-medium text-brand-navy hover:text-brand-royal transition-colors self-start sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
