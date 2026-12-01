"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Layers } from "lucide-react";
import { atelierTransition } from "@/lib/motion";
import { SpatialPlate } from "./SpatialPlate";

const PROTOTYPE_LAYERS = [
  {
    id: "01",
    title: "Product overview",
    caption:
      "Placeholder — awaiting verified LocalFit overview and primary desktop product screenshot.",
  },
  {
    id: "02",
    title: "Core workflow",
    caption:
      "Placeholder — awaiting verified LocalFit user flow or mobile screen capture.",
  },
  {
    id: "03",
    title: "System architecture",
    caption:
      "Placeholder — awaiting verified LocalFit technical stack and architecture notes.",
  },
] as const;

export function LocalFitStagePrototype() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROTOTYPE_LAYERS[activeIndex];

  return (
    <SpatialPlate
      folio={`0${activeIndex + 1} / 0${PROTOTYPE_LAYERS.length}`}
      label="LocalFit spatial stage (prototype)"
      interactive
      className="flex flex-col gap-5"
    >
      {/* Layer switcher */}
      <div
        role="tablist"
        aria-label="LocalFit stage layers"
        className="flex flex-wrap items-center gap-2"
      >
        {PROTOTYPE_LAYERS.map((layer, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={layer.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-3 text-[13px] transition-colors duration-150 ${
                selected
                  ? "bg-ink text-plate font-medium"
                  : "bg-raised text-ink-secondary hover:text-ink"
              }`}
            >
              <span className="font-mono text-[12px] tabular opacity-80">
                {layer.id}
              </span>
              <span>{layer.title}</span>
            </button>
          );
        })}
      </div>

      {/* Z-depth visual stage */}
      <div className="relative overflow-hidden rounded-[12px] bg-raised p-6 hairline-border min-h-[240px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={atelierTransition}
            className="flex flex-1 flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between text-ink-muted">
              <div className="flex items-center gap-2">
                <Layers size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[12px] tabular">
                  Layer {current.id}
                </span>
              </div>
              <span className="rounded-[4px] bg-plate px-2 py-1 font-mono text-[12px] text-ink-muted hairline-border">
                Awaiting asset
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-[18px] font-medium text-ink">
                {current.title}
              </h3>
              <p className="max-w-[46ch] text-[14px] leading-5 text-ink-secondary">
                {current.caption}
              </p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </SpatialPlate>
  );
}
