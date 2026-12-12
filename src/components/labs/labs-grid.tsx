"use client";

import Link from "next/link";
import {
  ArrowRight,
  Server,
  Globe,
  Search,
  Shield,
  FileText,
  Code2,
  BookOpen,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { labs } from "@/constants/labs";
import { GlassCard } from "@/components/shared/glass-card";

const iconMap: Record<string, LucideIcon> = {
  server: Server,
  globe: Globe,
  search: Search,
  shield: Shield,
  "file-text": FileText,
  "code-2": Code2,
  "book-open": BookOpen,
  rocket: Rocket,
};

export function LabsGrid() {
  return (
    <div className="section-container pb-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {labs.map((lab) => (
          <motion.div key={lab.slug} variants={staggerItem}>
            <Link href={`/labs/${lab.slug}`}>
              <GlassCard
                className={`group h-full cursor-pointer p-6 ${
                  lab.status === "coming-soon" ? "opacity-60" : ""
                }`}
                glow={lab.status === "active"}
              >
                {/* Icon + Status */}
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-muted">
                    {(() => {
                      const IconComponent = iconMap[lab.icon] || Shield;
                      return (
                        <IconComponent size={20} className="text-emerald" />
                      );
                    })()}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      lab.status === "active"
                        ? "bg-emerald-muted text-emerald"
                        : "bg-surface-hover text-text-muted"
                    }`}
                  >
                    {lab.status === "active" ? "Active" : "Coming Soon"}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-4 text-base font-bold text-text-primary group-hover:text-emerald transition-colors">
                  {lab.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-emerald/70">
                  {lab.category}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted line-clamp-2">
                  {lab.description}
                </p>

                {/* View link */}
                <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-emerald transition-colors group-hover:text-emerald-hover">
                  {lab.status === "active" ? "Explore Lab" : "Stay Tuned"}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
