"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/shared/brand-icons";
import { motion } from "framer-motion";
import {
  fadeIn,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import type { Project } from "@/constants/projects";
import { GlassCard } from "@/components/shared/glass-card";
import { TechBadge } from "@/components/shared/tech-badge";
import { SectionLabel } from "@/components/shared/section-label";

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="section-container pb-12 pt-28 lg:pt-36">
        <Link
          href="/projects"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-emerald"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to Projects
        </Link>

        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
          <span className="inline-block rounded-full bg-emerald-muted px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
            {project.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {project.longDescription}
          </p>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} name={tech} size="md" />
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/50 px-6 py-3 text-sm font-semibold text-text-primary transition-all hover:border-border-hover hover:bg-surface-hover"
              >
                <GithubIcon size={16} />
                View Source
              </a>
            )}
            {project.liveDemo && project.liveDemo !== "#" && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-background transition-all hover:bg-emerald-hover"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Content sections */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="section-container space-y-8"
      >
        {/* Overview */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Overview</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <p className="text-sm leading-relaxed text-text-secondary">
              {project.overview}
            </p>
          </GlassCard>
        </motion.div>

        {/* Architecture */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Architecture</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <p className="text-sm leading-relaxed text-text-secondary">
              {project.architecture}
            </p>
          </GlassCard>
        </motion.div>

        {/* Security */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Security Considerations</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <p className="text-sm leading-relaxed text-text-secondary">
              {project.security}
            </p>
          </GlassCard>
        </motion.div>

        {/* Lessons Learned */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Business Impact & Mitigations</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <ul className="space-y-2">
              {project.lessonsLearned.map((lesson) => (
                <li
                  key={lesson}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                  {lesson}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Future Improvements */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Hardening & Scalability Roadmap</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <ul className="space-y-2">
              {project.futureImprovements.map((improvement) => (
                <li
                  key={improvement}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                  {improvement}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Closing CTA */}
        <motion.div variants={staggerItem}>
          <GlassCard className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-text-primary">
                Need a similar outcome for your product?
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Let&apos;s scope a hardened build or security audit for your team.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-background transition-all hover:bg-emerald-hover"
            >
              Start a Project
              <ExternalLink size={16} />
            </Link>
          </GlassCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
