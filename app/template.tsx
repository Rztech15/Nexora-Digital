"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Re-mounts on every navigation, giving each page a soft fade-and-rise entrance. */
export default function Template({ children }: { children: ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>;
}
