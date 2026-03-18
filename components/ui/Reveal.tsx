"use client";

import { motion } from "framer-motion";
import { cn } from "@/components/ui/cn";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={reduced ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
      transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut", delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

