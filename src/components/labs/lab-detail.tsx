"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Wrench,
  BookOpen,
  ExternalLink,
  Server,
  Globe,
  Search,
  Shield,
  FileText,
  Code2,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeIn,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import type { Lab } from "@/constants/labs";
import { GlassCard } from "@/components/shared/glass-card";
import { TechBadge } from "@/components/shared/tech-badge";
import { SectionLabel } from "@/components/shared/section-label";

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

interface LabDetailProps {
  lab: Lab;
}

export function LabDetail({ lab }: LabDetailProps) {
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="section-container pb-12 pt-28 lg:pt-36">
        <Link
          href="/labs"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-emerald"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to Labs
        </Link>

        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-muted">
              {(() => {
                const IconComponent = iconMap[lab.icon] || Shield;
                return <IconComponent size={28} className="text-emerald" />;
              })()}
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald">
                {lab.category}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {lab.title}
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {lab.description}
          </p>

          <div className="mt-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                lab.status === "active"
                  ? "bg-emerald-muted text-emerald"
                  : "bg-surface-hover text-text-muted"
              }`}
            >
              {lab.status === "active" ? "Active" : "Coming Soon"}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Content */}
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
              {lab.content}
            </p>
          </GlassCard>
        </motion.div>

        {/* Tools */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Tools & Technologies</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Wrench size={16} className="text-emerald" />
              <span className="text-sm font-semibold text-text-primary">
                Tools Used
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lab.tools.map((tool) => (
                <TechBadge key={tool} name={tool} size="md" />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Resources */}
        <motion.div variants={staggerItem}>
          <SectionLabel>Resources & References</SectionLabel>
          <GlassCard className="mt-4 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={16} className="text-emerald" />
              <span className="text-sm font-semibold text-text-primary">
                Related Resources
              </span>
            </div>
            <ul className="space-y-2">
              {lab.resources.map((resource) => (
                <li
                  key={resource}
                  className="flex items-center gap-2 text-sm text-text-secondary"
                >
                  <ExternalLink
                    size={12}
                    className="text-text-muted shrink-0"
                  />
                  {resource}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Coming soon notice for inactive labs */}
        {lab.status === "coming-soon" && (
          <motion.div variants={staggerItem}>
            <GlassCard className="border-amber-500/20 p-6">
              <p className="text-sm text-text-secondary">
              🚧 This lab section is currently under development. New research
                and vulnerability advisories are published as engagements are
                completed. Stay tuned!
              </p>
            </GlassCard>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
