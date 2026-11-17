"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/**
 * Loads only the DOM animation feature set (~15kb instead of ~34kb) and makes
 * every animation honour the visitor's reduced-motion preference.
 * Components must use `m.*` (not `motion.*`) — enforced by `strict`.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
