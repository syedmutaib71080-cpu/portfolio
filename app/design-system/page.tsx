"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatePanel } from "@/components/ui/StatePanel";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";
import { LocalFitStagePrototype } from "@/components/spatial/LocalFitStagePrototype";

const COLOR_TOKENS = [
  { name: "Page", hex: "#f7f4ee", className: "bg-page" },
  { name: "Plate", hex: "#fdfbf7", className: "bg-plate" },
  { name: "Raised", hex: "#efe9df", className: "bg-raised" },
  { name: "Primary ink", hex: "#1f1b16", className: "bg-ink" },
  { name: "Secondary ink", hex: "#5e554a", className: "bg-ink-secondary" },
  { name: "Muted ink", hex: "#6e655a", className: "bg-ink-muted" },
  { name: "Accent", hex: "#b84318", className: "bg-accent" },
] as const;

export default function DesignSystemPage() {
  const [retryCount, setRetryCount] = useState(0);

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-6 py-12 md:px-8 md:py-16">
      <header className="space-y-3 hairline-b pb-8">
        <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
          01 — Atelier design system &amp; interaction prototype
        </p>
        <h1 className="font-serif text-[36px] leading-[1.08] tracking-[-0.02em] text-ink md:text-[48px]">
          Visual foundation &amp; states
        </h1>
        <p className="max-w-[44rem] text-[15px] leading-6 text-ink-secondary">
          Warm Light neutral ramp, 4px spacing grid, nested radii, single
          easing curve, keyboard focus rings, and reduced-motion fallbacks.
        </p>
      </header>

      {/* Color Tokens */}
      <section className="space-y-4">
        <h2 className="text-[15px] font-medium text-ink">
          Neutral ramp &amp; single accent
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {COLOR_TOKENS.map((token) => (
            <div
              key={token.name}
              className="rounded-[12px] bg-plate p-3 hairline-border"
            >
              <div
                className={`h-14 w-full rounded-[8px] hairline-border ${token.className}`}
              />
              <div className="mt-3 space-y-0.5">
                <p className="text-[13px] font-medium text-ink">{token.name}</p>
                <p className="font-mono text-[12px] text-ink-muted tabular">
                  {token.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography & Controls */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SpatialPlate
          folio="02"
          label="Typography"
          className="lg:col-span-7"
          plateClassName="space-y-4"
        >
          <p className="font-serif text-[36px] leading-[1.1] tracking-[-0.02em] text-ink">
            Instrument Serif — hero &amp; page titles
          </p>
          <p className="text-[15px] leading-6 text-ink-secondary">
            Instrument Sans (400, 500, 600) handles all interface copy,
            navigation, and long-form reading without italic emphasis or heavy
            700–900 weights.
          </p>
          <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
            JetBrains Mono — 01 / 02 / 2026 tabular indices &amp; metadata
          </p>
        </SpatialPlate>

        <SpatialPlate
          folio="03"
          label="Actions & focus"
          className="lg:col-span-5"
          plateClassName="space-y-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="accent" size="hero">
              <span>Primary accent</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Button>
            <Button variant="primary" size="hero">
              Primary ink
            </Button>
            <Button variant="secondary" size="hero">
              Secondary
            </Button>
            <Button variant="ghost" size="nav">
              Ghost nav
            </Button>
          </div>
          <p className="text-[13px] leading-5 text-ink-muted">
            Tab through controls to inspect the 2px accent focus ring and
            150ms surface transitions.
          </p>
        </SpatialPlate>
      </section>

      {/* Spatial Stage Prototype */}
      <section className="space-y-4">
        <h2 className="text-[15px] font-medium text-ink">
          Spatial plate &amp; LocalFit stage prototype
        </h2>
        <LocalFitStagePrototype />
      </section>

      {/* System States */}
      <section className="space-y-4">
        <h2 className="text-[15px] font-medium text-ink">
          Loading, empty, error &amp; fallback states
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <StatePanel
            kind="loading"
            title="Fetching portfolio entries"
            description="Retrieving published projects from the content store."
          />
          <StatePanel
            kind="empty"
            title="No entries in this category"
            description="Projects added in the admin dashboard will appear here once published."
          />
          <StatePanel
            kind="error"
            title="Could not load project details"
            description="A temporary connection issue occurred while reading this record."
            actionLabel={`Retry (${retryCount})`}
            onAction={() => setRetryCount((c) => c + 1)}
          />
          <StatePanel
            kind="fallback"
            title="Reduced spatial mode active"
            description="Touch devices and reduced-motion preferences display clean stepped layers instead of pointer tilt."
          />
        </div>
      </section>
    </div>
  );
}
