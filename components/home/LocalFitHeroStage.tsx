"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { atelierTransition } from "@/lib/motion";
import type { HomeLayerItem } from "@/lib/data/home";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";

interface LocalFitHeroStageProps {
  title: string;
  subtitle: string;
  layers: readonly HomeLayerItem[];
  caseStudyHref: string;
}

export function LocalFitHeroStage({
  title,
  subtitle,
  layers,
  caseStudyHref,
}: LocalFitHeroStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = layers[activeIndex];

  const handleStep = useCallback(
    (delta: number, moveFocus = false) => {
      setActiveIndex((prev) => {
        const next = (prev + delta + layers.length) % layers.length;
        if (moveFocus) {
          queueMicrotask(() => tabRefs.current[next]?.focus());
        }
        return next;
      });
    },
    [layers.length]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStep(1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStep(-1, true);
      }
    },
    [handleStep]
  );

  return (
    <SpatialPlate
      folio={`0${activeIndex + 1} / 0${layers.length}`}
      label={`${subtitle} — ${title}`}
      interactive
      plateClassName="flex flex-col gap-5"
    >
      {/* Layer tabs (keyboard arrow + click) */}
      <div
        role="tablist"
        aria-label="LocalFit showcase layers"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap items-center gap-2"
      >
        {layers.map((layer, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={layer.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`hero-tab-${layer.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`hero-panel-${layer.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
                selected
                  ? "bg-ink font-medium text-plate"
                  : "bg-raised text-ink-secondary hover:text-ink"
              }`}
            >
              <span className="font-mono text-[12px] tabular opacity-80">
                {layer.id}
              </span>
              <span>{layer.label}</span>
            </button>
          );
        })}
      </div>

      {/* Layered Z-depth stage */}
      <div
        id={`hero-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`hero-tab-${current.id}`}
        className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[12px] bg-raised p-6 hairline-border md:min-h-[300px]"
      >
        {/* Subtle depth back-plate */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mb-3 h-2 w-[92%] rounded-t-[8px] bg-plate/60 hairline-border"
        />

        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={atelierTransition}
            className="flex flex-1 flex-col justify-between gap-6 rounded-[10px] bg-plate p-5 hairline-border shadow-[var(--shadow-sm)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-ink-muted">
                <Layers size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[12px] tabular">
                  {title} / {current.id}
                </span>
              </div>
              <span className="rounded-[4px] bg-raised px-2 py-1 font-mono text-[12px] text-ink-muted">
                {current.assetStatus}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-[18px] font-medium text-ink">
                {current.label}
              </h2>
              <p className="max-w-[46ch] text-[14px] leading-5 text-ink-secondary">
                {current.summary}
              </p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Stage footer: step controls (touch-friendly) + case study link */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous LocalFit layer"
            className="inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-[8px] bg-raised text-ink-secondary hairline-border transition-colors duration-150 hover:text-ink"
          >
            <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next LocalFit layer"
            className="inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-[8px] bg-raised text-ink-secondary hairline-border transition-colors duration-150 hover:text-ink"
          >
            <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <Link
          href={caseStudyHref}
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
        >
          <span>Open LocalFit case study</span>
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </SpatialPlate>
  );
}
