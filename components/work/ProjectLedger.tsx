"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { atelierTransition } from "@/lib/motion";
import {
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from "@/lib/data/projects";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";
import { StatePanel } from "@/components/ui/StatePanel";

interface ProjectLedgerProps {
  projects: readonly PortfolioProject[];
}

export function ProjectLedger({ projects }: ProjectLedgerProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const [focusedSlug, setFocusedSlug] = useState<string | null>(
    projects[0]?.slug ?? null
  );

  const activeProject = useMemo(() => {
    if (filtered.length === 0) return null;
    return filtered.find((p) => p.slug === focusedSlug) ?? filtered[0];
  }, [filtered, focusedSlug]);

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
            selectedCategory === "All"
              ? "bg-ink font-medium text-plate"
              : "bg-plate text-ink-secondary hairline-border hover:bg-raised hover:text-ink"
          }`}
        >
          <span>All</span>
          <span className="font-mono text-[12px] tabular opacity-75">
            {projects.length}
          </span>
        </button>

        {PROJECT_CATEGORIES.map((category) => {
          const count = projects.filter((p) => p.category === category).length;
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
                active
                  ? "bg-ink font-medium text-plate"
                  : "bg-plate text-ink-secondary hairline-border hover:bg-raised hover:text-ink"
              }`}
            >
              <span>{category}</span>
              <span className="font-mono text-[12px] tabular opacity-75">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State or Split-Plane Spatial Ledger */}
      {filtered.length === 0 ? (
        <StatePanel
          kind="empty"
          title={`No published projects in ${selectedCategory}`}
          description="Entries added and published through the admin dashboard for this category will appear here automatically."
          actionLabel="Show all projects"
          onAction={() => setSelectedCategory("All")}
        />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Ordered Typographic Ledger */}
          <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b lg:col-span-7">
            {filtered.map((project, index) => {
              const isSelected = activeProject?.slug === project.slug;
              const folioNum = `0${index + 1}`;
              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  data-cursor="open"
                  onMouseEnter={() => setFocusedSlug(project.slug)}
                  onFocus={() => setFocusedSlug(project.slug)}
                  className={`group block rounded-[8px] px-3 py-5 -mx-3 transition-colors duration-150 ${
                    isSelected ? "bg-plate" : "hover:bg-plate/60"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[12px] tabular ${
                          isSelected ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {folioNum}
                      </span>
                      <h2 className="text-[18px] font-medium text-ink">
                        {project.title}
                      </h2>
                      {project.isFeatured && (
                        <span className="rounded-[4px] bg-raised px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[13px] text-ink-secondary">
                      <span>{project.category}</span>
                      <span className="font-mono text-[12px] text-ink-muted tabular">
                        {project.dateLabel}
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Mobile & inline summary */}
                  <p className="mt-2 pl-8 text-[14px] leading-5 text-ink-secondary lg:hidden">
                    {project.shortDescription}
                  </p>
                  <p className="mt-1.5 pl-8 font-mono text-[12px] text-ink-muted">
                    {project.status}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Right: Sticky Spatial Preview Stage (Desktop) */}
          {activeProject && (
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <SpatialPlate
                folio={activeProject.category}
                label={activeProject.status}
                interactive
                plateClassName="space-y-5"
              >
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeProject.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={atelierTransition}
                    className="space-y-4"
                  >
                    {activeProject.coverImage.url ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-page hairline-border">
                        <Image
                          src={activeProject.coverImage.url}
                          alt={activeProject.coverImage.alt}
                          fill
                          sizes="(max-width: 1280px) 40vw, 480px"
                          className="object-contain"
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
                          {activeProject.coverImage.note}
                        </p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <h3 className="text-[20px] font-medium text-ink">
                        {activeProject.title}
                      </h3>
                      <p className="text-[14px] leading-6 text-ink-secondary">
                        {activeProject.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[4px] bg-raised px-2 py-1 font-mono text-[12px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        href={`/work/${activeProject.slug}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-ink px-4 text-[13px] font-medium text-plate transition-colors duration-150 hover:bg-ink/90"
                      >
                        <span>Open project</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                      {activeProject.links.live.url && (
                        <a
                          href={activeProject.links.live.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-raised px-3.5 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-page"
                        >
                          <span>Live demo</span>
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </m.div>
                </AnimatePresence>
              </SpatialPlate>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
