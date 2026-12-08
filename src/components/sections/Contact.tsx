import React from "react";
import { Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { ProfileContacts } from "@/types";

export interface ContactProps {
  contacts: ProfileContacts;
}

export function Contact({ contacts }: ContactProps) {
  const channels = [
    {
      name: "LinkedIn",
      handle: "/in/bayusedana",
      href: contacts.linkedin,
      icon: "linkedin",
    },
    {
      name: "GitHub",
      handle: "@bayusedana26",
      href: contacts.github,
      icon: "github",
    },
    {
      name: "Medium",
      handle: "@bayusedana26",
      href: contacts.medium,
      icon: "medium",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-brand-navy bg-[radial-gradient(ellipse_55%_60%_at_90%_14%,rgba(22,165,245,0.16),transparent_65%)] text-white py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-royal via-brand-electric to-brand-royal"
      />
      <div className="max-w-container mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-electric">
            Contact &amp; Collaboration
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase tracking-tight leading-[1.04] text-white mt-3"
          >
            Have an interesting problem to solve?
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mt-5">
            Let&apos;s build something useful together.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <Button
              href={contacts.whatsapp}
              variant="onDark"
              external
              className="w-full sm:w-auto px-6"
            >
              <BrandIcon name="whatsapp" size={18} className="w-[18px] h-[18px]" />
              <span>Contact via WhatsApp</span>
            </Button>

            <Button
              href={`mailto:${contacts.email}`}
              variant="ghostOnDark"
              className="w-full sm:w-auto px-6"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email Me ({contacts.email})</span>
            </Button>

            <CopyEmailButton
              email={contacts.email}
              tone="dark"
              className="w-full sm:w-auto"
            />
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
            Find me elsewhere
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {channels.map((channel) => (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-11 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <BrandIcon
                  name={channel.icon}
                  size={18}
                  className="w-[18px] h-[18px] text-white shrink-0"
                />
                <span>{channel.name}</span>
                <span className="text-slate-400">{channel.handle}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
