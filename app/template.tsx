"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "./lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0.94, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION.duration.ui, ease: MOTION.easeOut }}
    >
      {children}
    </motion.div>
  );
}
