"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { atelierTransition } from "@/lib/motion";
import type { CaseStudyStep } from "@/lib/data/localfit";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";

interface LocalFitWalkthroughProps {
  projectTitle: string;
  steps: readonly CaseStudyStep[];
}

export function LocalFitWalkthrough({
  projectTitle,
  steps,
}: LocalFitWalkthroughProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = steps[activeIndex];

  const handleStep = useCallback(
    (delta: number, moveFocus = false) => {
      setActiveIndex((prev) => {
        const next = (prev + delta + steps.length) % steps.length;
        if (moveFocus) {
          queueMicrotask(() => tabRefs.current[next]?.focus());
        }
        return next;
      });
    },
    [steps.length]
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
      folio={`0${activeIndex + 1} / 0${steps.length}`}
      label={`${projectTitle} — visual walkthrough`}
      interactive
      plateClassName="flex flex-col gap-5"
    >
      {/* Step tabs */}
      <div
        role="tablist"
        aria-label={`${projectTitle} walkthrough steps`}
        onKeyDown={handleKeyDown}
        className="flex flex-wrap items-center gap-2"
      >
        {steps.map((step, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={step.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`walkthrough-tab-${step.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`walkthrough-panel-${step.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3.5 md:px-3 text-[13px] transition-colors duration-150 ${
                selected
                  ? "bg-ink font-medium text-plate"
                  : "bg-raised text-ink-secondary hover:text-ink"
              }`}
            >
              <span className="font-mono text-[12px] tabular opacity-80">
                {step.id}
              </span>
              <span>{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Walkthrough viewport */}
      <div
        id={`walkthrough-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`walkthrough-tab-${current.id}`}
        className="relative overflow-hidden rounded-[12px] bg-raised p-4 hairline-border md:p-6"
      >
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={atelierTransition}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
          >
            {/* Media / honest placeholder frame */}
            <div className="lg:col-span-7">
              {current.imageUrl ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-plate hairline-border">
                  <Image
                    src={current.imageUrl}
                    alt={current.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-contain"
                    priority={activeIndex === 0}
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-[8px] bg-plate p-6 text-center hairline-border">
                  <ImageOff
                    size={18}
                    strokeWidth={1.5}
                    className="text-ink-muted"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-mono text-[12px] text-ink-muted tabular">
                      {projectTitle} / Frame {current.id}
                    </p>
                    <p className="text-[13px] text-ink-secondary">
                      {current.assetNote}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Step narrative */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
                Step {current.id}
              </p>
              <h2 className="text-[20px] font-medium leading-7 text-ink">
                {current.title}
              </h2>
              <p className="text-[14px] leading-6 text-ink-secondary">
                {current.caption}
              </p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Stepper controls */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous walkthrough frame"
            className="inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-[8px] bg-raised text-ink-secondary hairline-border transition-colors duration-150 hover:text-ink"
          >
            <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next walkthrough frame"
            className="inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-[8px] bg-raised text-ink-secondary hairline-border transition-colors duration-150 hover:text-ink"
          >
            <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <span className="font-mono text-[12px] text-ink-muted tabular">
          Use arrow keys or buttons to step
        </span>
      </div>
    </SpatialPlate>
  );
}
