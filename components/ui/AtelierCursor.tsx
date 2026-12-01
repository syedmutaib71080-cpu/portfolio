"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hybrid desktop-only custom cursor with smooth rAF inertia and context labels.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function AtelierCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine =
      window.matchMedia("(any-pointer: fine)").matches ||
      window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        visible = false;
        return;
      }
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        rx = mx;
        ry = my;
        visible = true;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, [role='tab'], input, select, textarea"
      );

      if (cursorEl) {
        const type = cursorEl.getAttribute("data-cursor");
        setLabel(type ? type.toUpperCase() : null);
        setIsHovering(true);
      } else if (interactiveEl) {
        setLabel(null);
        setIsHovering(true);
      } else {
        setLabel(null);
        setIsHovering(false);
      }
    };

    const onLeave = () => {
      visible = false;
      setIsHovering(false);
      setLabel(null);
    };

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = visible ? "1" : "0";
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible ? "1" : "0";
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
          label
            ? "h-12 w-20 border-accent/70 bg-[#07080a]/85 backdrop-blur-sm"
            : isHovering
              ? "h-9 w-9 border-amber-accent/70 bg-amber-accent/10"
              : "h-6 w-6 border-[rgba(240,238,232,0.32)]"
        }`}
        style={{ opacity: 0 }}
      >
        {label && (
          <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink">
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-1.5 w-1.5 rounded-full bg-accent md:block"
        style={{ opacity: 0 }}
      />
    </>
  );
}
