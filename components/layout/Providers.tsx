"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Global safety net: Motion skips transform and layout animations when the visitor prefers reduced motion. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
