import type { Transition } from "framer-motion";

/**
 * Unslop single easing curve: cubic-bezier(0.22, 1, 0.36, 1)
 */
export const ATELIER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_TIMING = {
  fast: 0.15,
  menu: 0.2,
  enter: 0.38,
  stagger: 0.05,
} as const;

export const atelierTransition: Transition = {
  duration: MOTION_TIMING.enter,
  ease: ATELIER_EASE,
};

export const fastTransition: Transition = {
  duration: MOTION_TIMING.fast,
  ease: ATELIER_EASE,
};

export const menuTransition: Transition = {
  duration: MOTION_TIMING.menu,
  ease: ATELIER_EASE,
};
