"use client";

import { m } from "motion/react";
import { useEffect } from "react";

/**
 * Route enter transition. A template re-mounts on every navigation, so each
 * page fades up briefly — fast enough never to feel like waiting.
 *
 * The very first page load is NOT animated: server HTML must be visible
 * immediately (LCP, and visitors without JavaScript). Exit animations are
 * intentionally omitted because they would delay navigation.
 */
let hasNavigated = false;

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <m.div
      initial={animate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
