"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, FlaskConical, Globe, ImageOff } from "lucide-react";
import type { ExperimentEntry, WebsiteEntry } from "@/lib/data/websites";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";
import { StatePanel } from "@/components/ui/StatePanel";

interface WebsitesShowcaseProps {
  websites: readonly WebsiteEntry[];
  experiments: readonly ExperimentEntry[];
}

type ViewFilter = "all" | "websites" | "experiments";

export function WebsitesShowcase({
  websites,
  experiments,
}: WebsitesShowcaseProps) {
  const [filter, setFilter] = useState<ViewFilter>("all");

  const showWebsites = filter === "all" || filter === "websites";
  const showExperiments = filter === "all" || filter === "experiments";

  return (
    <div className="space-y-12">
      {/* Filter Controls */}
      <div
        role="group"
        aria-label="Filter websites and experiments"
        className="flex flex-wrap items-center gap-2"
      >
        {(
          [
            { id: "all", label: "All", count: websites.length + experiments.length },
            { id: "websites", label: "Websites", count: websites.length },
            { id: "experiments", label: "Experiments", count: experiments.length },
          ] as const
        ).map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
                active
                  ? "bg-ink font-medium text-plate"
                  : "bg-plate text-ink-secondary hairline-border hover:bg-raised hover:text-ink"
              }`}
            >
              <span>{item.label}</span>
              <span className="font-mono text-[12px] tabular opacity-75">
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Websites Section */}
      {showWebsites && (
        <section aria-labelledby="websites-heading" className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="websites-heading"
              className="font-mono text-[12px] leading-4 text-ink-muted tabular"
            >
              01 — Websites
            </h2>
            <span className="font-mono text-[12px] text-ink-muted tabular">
              {websites.length} {websites.length === 1 ? "entry" : "entries"}
            </span>
          </div>

          {websites.length === 0 ? (
            <StatePanel
              kind="empty"
              title="No websites published yet"
              description="Verified website projects — including preview images, live URLs, and context — will appear here once added."
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {websites.map((site, idx) => (
                <SpatialPlate
                  key={site.id}
                  folio={`0${idx + 1}`}
                  label={site.context ?? "Website"}
                  interactive={site.isFeatured}
                  className={site.isFeatured ? "lg:col-span-12" : "lg:col-span-6"}
                  plateClassName="flex flex-col justify-between gap-5"
                >
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      site.isFeatured ? "lg:grid-cols-12 lg:items-center" : ""
                    }`}
                  >
                    {!site.linkOnly && (
                      <div className={site.isFeatured ? "lg:col-span-7" : ""}>
                        {site.previewImage.url ? (
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-raised hairline-border">
                            <Image
                              src={site.previewImage.url}
                              alt={site.previewImage.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 680px"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-[10px] bg-raised p-6 text-center hairline-border">
                            <ImageOff
                              size={18}
                              strokeWidth={1.5}
                              className="text-ink-muted"
                              aria-hidden="true"
                            />
                            <p className="font-mono text-[12px] text-ink-muted">
                              {site.previewImage.note}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div
                      className={`space-y-4 ${
                        site.isFeatured && !site.linkOnly ? "lg:col-span-5" : "lg:col-span-12"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-ink-muted">
                          <Globe size={16} strokeWidth={1.5} aria-hidden="true" />
                          <h3 className="text-[18px] font-medium text-ink">
                            {site.name}
                          </h3>
                        </div>
                        <p className="text-[14px] leading-6 text-ink-secondary">
                          {site.description}
                        </p>
                      </div>

                      {site.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {site.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[4px] bg-raised px-2 py-1 font-mono text-[12px] text-ink-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {site.liveUrl ? (
                        <a
                          href={site.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="open"
                          className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-ink px-4 text-[13px] font-medium text-page transition-colors duration-150 hover:bg-ink/90"
                        >
                          <span>Visit website</span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="inline-flex h-9 items-center rounded-[8px] bg-raised px-3 font-mono text-[12px] text-ink-muted hairline-border">
                          Awaiting live URL
                        </span>
                      )}
                    </div>
                  </div>
                </SpatialPlate>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Experiments Section (restrained when empty per brief) */}
      {showExperiments && (
        <section
          aria-labelledby="experiments-heading"
          className="hairline-t pt-10 space-y-6"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="experiments-heading"
              className="font-mono text-[12px] leading-4 text-ink-muted tabular"
            >
              02 — Experiments &amp; prototypes
            </h2>
            <span className="font-mono text-[12px] text-ink-muted tabular">
              {experiments.length}{" "}
              {experiments.length === 1 ? "entry" : "entries"}
            </span>
          </div>

          {experiments.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] bg-plate px-5 py-4 hairline-border">
              <div className="flex items-center gap-3 text-[14px] text-ink-secondary">
                <FlaskConical
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-ink-muted"
                  aria-hidden="true"
                />
                <span>
                  No standalone experiments published yet. Smaller AI and
                  technical explorations will appear here as they are added.
                </span>
              </div>
              <Link
                href="/work"
                className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-raised px-3.5 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised/80"
              >
                <span>View main projects</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
              {experiments.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-ink-muted tabular">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[16px] font-medium text-ink">
                        {exp.title}
                      </h3>
                      <span className="rounded-[4px] bg-raised px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                        {exp.kind}
                      </span>
                    </div>
                    <p className="max-w-[56ch] pl-7 text-[14px] leading-5 text-ink-secondary">
                      {exp.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pl-7 md:pl-0">
                    <span className="font-mono text-[12px] text-ink-muted">
                      {exp.status}
                    </span>
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 md:h-9 items-center gap-1 rounded-[8px] bg-plate px-3 text-[13px] font-medium text-ink hairline-border hover:bg-raised"
                      >
                        <span>Open</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
