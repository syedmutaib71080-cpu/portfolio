import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { getPublicContactData } from "@/lib/data/cms-public";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct contact options for Syed Mutaib via WhatsApp, Instagram, and project links.",
};

export default async function ContactPage() {
  const contact = await getPublicContactData();
  const { whatsapp, secondaryChannels, projectLinks } = contact;

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-8 md:py-16">
      {/* Editorial Header */}
      <header className="mb-12 space-y-4 hairline-b pb-8">
        <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
          {contact.folio}
        </p>
        <h1 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink md:text-[56px] md:tracking-[-0.025em]">
          {contact.headline}
        </h1>
        <p className="max-w-[40rem] text-[18px] leading-7 text-ink-secondary">
          {contact.intro}
        </p>
      </header>

      {/* Asymmetric Contact Layout */}
      <section
        aria-label="Direct contact channels"
        className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-start"
      >
        {/* Left: Prominent WhatsApp SpatialPlate */}
        <SpatialPlate
          folio="01"
          label="Primary channel"
          interactive
          className="lg:col-span-7"
          plateClassName="space-y-6"
        >
          <div className="flex items-center gap-2.5 text-ink-muted">
            <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            <h2 className="text-[20px] font-medium text-ink">
              {whatsapp.label}
            </h2>
          </div>

          <p className="max-w-[46ch] text-[15px] leading-6 text-ink-secondary">
            {whatsapp.description}
          </p>

          {whatsapp.href ? (
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Syed Mutaib on WhatsApp (opens in new tab)"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98]"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <span className="font-mono text-[12px] text-ink-muted tabular">
                {whatsapp.displayValue}
              </span>
            </div>
          ) : (
            <div className="rounded-[12px] bg-raised p-4 hairline-border space-y-1">
              <p className="font-mono text-[12px] text-ink-muted">
                {whatsapp.placeholderNote}
              </p>
              <p className="text-[14px] text-ink-secondary">
                {whatsapp.displayValue}
              </p>
            </div>
          )}
        </SpatialPlate>

        {/* Right: Instagram, Optional Email & Project Links */}
        <div className="space-y-8 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border lg:col-span-5">
          <div className="space-y-4">
            <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
              02 — Social &amp; direct links
            </p>
            <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
              {secondaryChannels.map((channel) => (
                <div key={channel.id} className="py-4 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-ink">
                      {channel.kind === "instagram" ? (
                        <Instagram
                          size={16}
                          strokeWidth={1.5}
                          className="shrink-0 text-ink-muted"
                          aria-hidden="true"
                        />
                      ) : (
                        <Mail
                          size={16}
                          strokeWidth={1.5}
                          className="shrink-0 text-ink-muted"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-[15px] font-medium">
                        {channel.label}
                      </span>
                    </div>

                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={
                          channel.kind === "instagram" ? "_blank" : undefined
                        }
                        rel={
                          channel.kind === "instagram"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        aria-label={`Open ${channel.label}`}
                        className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-plate px-3 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised"
                      >
                        <span>{channel.displayValue}</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="font-mono text-[12px] text-ink-muted">
                        {channel.placeholderNote}
                      </span>
                    )}
                  </div>

                  <p className="pl-6 text-[13px] leading-5 text-ink-secondary">
                    {channel.href ? channel.description : channel.displayValue}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
              03 — Portfolio links
            </p>
            <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
              {projectLinks.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex min-h-[48px] items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-[8px] transition-colors duration-150 hover:bg-plate"
                >
                  <span className="text-[14px] font-medium text-ink">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
