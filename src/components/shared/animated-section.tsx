"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeIn, viewportConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedSection({
  children,
  className,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeIn}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}
