"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  fadeInRight,
  viewportConfig,
} from "@/lib/animations";
import { projects } from "@/constants/projects";
import { appsecCapabilities } from "@/constants/tech-stack";
import { GlassCard } from "@/components/shared/glass-card";
import { TechBadge } from "@/components/shared/tech-badge";
import { StatusIndicator } from "@/components/shared/status-indicator";

export function FeaturedProjects() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
          {/* Left: Projects */}
          <div>
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-primary">
                Featured Projects
              </h2>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-emerald transition-colors hover:text-emerald-hover"
              >
                View all projects
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Project Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid gap-4 sm:grid-cols-2"
            >
              {featuredProjects.map((project) => (
                <motion.div key={project.slug} variants={staggerItem}>
                  <Link href={`/projects/${project.slug}`}>
                    <GlassCard className="group h-full cursor-pointer p-5" glow>
                      {/* Project image placeholder */}
                      <div className="mb-4 aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-elevated">
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="text-xs text-text-muted">
                            {project.title}
                          </span>
                        </div>
                      </div>

                      {/* Project info */}
                      <h3 className="text-sm font-bold text-text-primary group-hover:text-emerald transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-muted line-clamp-2">
                        {project.description}
                      </p>

                      {/* Tech badges */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <TechBadge key={tech} name={tech} />
                        ))}
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: AppSec Standards */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <GlassCard className="p-6 h-fit sticky top-24">
              <h3 className="text-lg font-bold text-text-primary">
                AppSec Standards
              </h3>
              <p className="mt-1 text-xs text-text-muted">
                Every engagement is delivered against real-world security
                controls.
              </p>
              <div className="mt-6 space-y-4">
                {appsecCapabilities.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <StatusIndicator status={item.status} />
                    <span className="text-sm text-text-secondary">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
