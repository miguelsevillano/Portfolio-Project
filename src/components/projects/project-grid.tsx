"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { projects } from "@/constants/projects";
import { GlassCard } from "@/components/shared/glass-card";
import { TechBadge } from "@/components/shared/tech-badge";

export function ProjectGrid() {
  return (
    <div className="section-container pb-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid gap-6 sm:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.div key={project.slug} variants={staggerItem}>
            <Link href={`/projects/${project.slug}`}>
              <GlassCard className="group h-full cursor-pointer p-6" glow>
                {/* Image placeholder */}
                <div className="mb-5 aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-elevated">
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-sm text-text-muted">
                      {project.title}
                    </span>
                  </div>
                </div>

                {/* Category badge */}
                <span className="inline-block rounded-full bg-emerald-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="mt-3 text-lg font-bold text-text-primary group-hover:text-emerald transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>

                {/* View link */}
                <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-emerald transition-colors group-hover:text-emerald-hover">
                  View Case Study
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
