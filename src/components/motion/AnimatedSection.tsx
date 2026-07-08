"use client";

import { motion, type HTMLMotionProps } from "motion/react";

export function AnimatedSection({
  children,
  delay = 0,
  y = 24,
  className,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
