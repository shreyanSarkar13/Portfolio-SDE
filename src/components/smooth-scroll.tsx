"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

export function SmoothScroll() {
  const reduced = useReducedMotion();
  return reduced === false ? <ReactLenis root /> : null;
}
