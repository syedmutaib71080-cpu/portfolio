"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { atelierTransition } from "@/lib/motion";
import type { HomeLayerItem } from "@/lib/data/home";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";

const HERO_LAYER_IMAGES: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/images/localfit/01-dashboard-overview.webp",
    alt: "LocalFit unified health dashboard overview",
  },
  "02": {
    src: "/images/localfit/03-ai-food-scan-review.webp",
    alt: "LocalFit AI Food Scanner meal review",
  },
  "03": {
    src: "/images/localfit/02-ai-nutrition-assistant.webp",
    alt: "LocalFit AI Nutrition Assistant",
  },
};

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
  const currentImg = HERO_LAYER_IMAGES[current.id];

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
      {/* Layer tabs */}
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
                  ? "bg-ink font-medium text-page"
                  : "bg-raised text-ink-secondary hairline-border hover:text-ink"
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

      {/* Z-depth visual stage with real LocalFit screenshot */}
      <div
        id={`hero-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`hero-tab-${current.id}`}
        className="relative overflow-hidden rounded-[10px] bg-raised p-4 hairline-border md:p-5"
      >
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={atelierTransition}
            className="space-y-4"
          >
            {currentImg && (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-page hairline-border">
                <Image
                  src={currentImg.src}
                  alt={currentImg.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-contain"
                  priority={activeIndex === 0}
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2 text-ink-muted">
                <Layers size={15} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[15px] font-medium text-ink">
                  {current.label}
                </span>
              </div>
              <span className="font-mono text-[12px] text-positive">
                {current.assetStatus}
              </span>
            </div>

            <p className="max-w-[54ch] text-[14px] leading-5 text-ink-secondary">
              {current.summary}
            </p>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Stage footer */}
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
          data-cursor="explore"
          className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-accent px-4 text-[13px] font-medium text-accent-ink transition-colors duration-150 hover:bg-accent-hover"
        >
          <span>Open LocalFit case study</span>
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </SpatialPlate>
  );
}
