"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";

interface SpatialPlateProps {
  folio?: string;
  label?: string;
  interactive?: boolean;
  className?: string;
  plateClassName?: string;
  children: ReactNode;
}

/**
 * Elevated Dark Atelier architectural plate with subtle top rim-highlight
 * and mouse-only CSS perspective tilt (auto-disabled on touch & reduced-motion).
 */
export function SpatialPlate({
  folio,
  label,
  interactive = false,
  className = "",
  plateClassName = "",
  children,
}: SpatialPlateProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || e.pointerType !== "mouse") return;
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      const el = plateRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: Number((-ny * 3.5).toFixed(2)),
        ry: Number((nx * 3.5).toFixed(2)),
      });
    },
    [interactive]
  );

  const handlePointerLeave = useCallback(() => {
    if (interactive) setTilt({ rx: 0, ry: 0 });
  }, [interactive]);

  return (
    <div className={`spatial-perspective ${className}`}>
      <div
        ref={plateRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          interactive
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                boxShadow:
                  "inset 0 1px 0 rgba(240, 238, 232, 0.06), var(--shadow-sm)",
              }
            : {
                boxShadow:
                  "inset 0 1px 0 rgba(240, 238, 232, 0.05), var(--shadow-sm)",
              }
        }
        className={`h-full rounded-[12px] bg-plate/90 backdrop-blur-sm p-6 hairline-border ${plateClassName}`}
      >
        {(folio || label) && (
          <div className="mb-4 flex items-center justify-between gap-4 hairline-b pb-3">
            {folio ? (
              <span className="font-mono text-[12px] leading-4 text-amber-accent tabular">
                {folio}
              </span>
            ) : (
              <span />
            )}
            {label && (
              <span className="font-mono text-[12px] leading-4 text-ink-muted">
                {label}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
