"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { featurePillars } from "@/constants/tech-stack";
import { GlassCard } from "@/components/shared/glass-card";

export function FeaturePillars() {
  return (
    <section className="border-t border-border-subtle py-16 lg:py-20">
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featurePillars.map((pillar) => (
            <motion.div key={pillar.title} variants={staggerItem}>
              <GlassCard className="h-full p-6">
                <pillar.icon
                  size={28}
                  className="text-emerald"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 text-sm font-bold text-text-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
