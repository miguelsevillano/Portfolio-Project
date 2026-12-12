"use client";

import { motion } from "framer-motion";
import {
  Download,
  Briefcase,
  GraduationCap,
  Target,
  Cpu,
  Shield,
} from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionLabel } from "@/components/shared/section-label";
import { TechBadge } from "@/components/shared/tech-badge";
import { StatusIndicator } from "@/components/shared/status-indicator";
import {
  professionalSummary,
  experiences,
  education,
  specializations,
  engineeringPrinciples,
  learningRoadmap,
  technicalCapabilities,
} from "@/constants/resume";

export function ResumeContent() {
  return (
    <div className="pb-20">
      {/* Download CTA */}
      <div className="section-container mb-12">
        <a
          href="#"
          className="group inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-background transition-all hover:bg-emerald-hover hover:shadow-lg hover:shadow-emerald/20"
        >
          <Download size={16} />
          Download Resume PDF
        </a>
      </div>

      {/* Professional Summary */}
      <section className="section-container mb-16">
        <SectionLabel>Professional Summary</SectionLabel>
        <GlassCard className="mt-4 p-6">
          <p className="text-sm leading-relaxed text-text-secondary">
            {professionalSummary}
          </p>
        </GlassCard>
      </section>

      {/* Experience */}
      <section className="section-container mb-16">
        <SectionLabel>Professional Experience</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 space-y-4"
        >
          {experiences.map((exp) => (
            <motion.div key={exp.role + exp.company} variants={staggerItem}>
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-muted">
                    <Briefcase size={18} className="text-emerald" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-base font-bold text-text-primary">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium text-text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-emerald">
                      {exp.company}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {exp.description}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-text-muted"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.technologies.map((t) => (
                        <TechBadge key={t} name={t} />
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Education */}
      <section className="section-container mb-16">
        <SectionLabel>Education</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 space-y-4"
        >
          {education.map((edu) => (
            <motion.div key={edu.degree} variants={staggerItem}>
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-muted">
                    <GraduationCap size={18} className="text-emerald" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-text-primary">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-emerald">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {edu.period}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Specializations */}
      <section className="section-container mb-16">
        <SectionLabel>Current Specialization</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 grid gap-4 sm:grid-cols-3"
        >
          {specializations.map((spec) => (
            <motion.div key={spec.title} variants={staggerItem}>
              <GlassCard className="h-full p-5">
                <Target size={20} className="text-emerald" />
                <h3 className="mt-3 text-sm font-bold text-text-primary">
                  {spec.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {spec.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Technical Capabilities */}
      <section className="section-container mb-16">
        <SectionLabel>Technical Capabilities</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Object.entries(technicalCapabilities).map(([category, items]) => (
            <motion.div key={category} variants={staggerItem}>
              <GlassCard className="h-full p-5">
                <div className="flex items-center gap-2">
                  <Cpu size={16} className="text-emerald" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary">
                    {category}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <TechBadge key={item} name={item} />
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Engineering Principles */}
      <section className="section-container mb-16">
        <SectionLabel>Engineering Principles</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {engineeringPrinciples.map((principle) => (
            <motion.div key={principle.title} variants={staggerItem}>
              <GlassCard className="h-full p-5">
                <Shield size={18} className="text-emerald" />
                <h3 className="mt-3 text-sm font-bold text-text-primary">
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {principle.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Learning Roadmap */}
      <section className="section-container">
        <SectionLabel>Learning Roadmap</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-6 space-y-3"
        >
          {learningRoadmap.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <GlassCard className="p-5">
                <div className="flex items-center gap-4">
                  <StatusIndicator
                    status={
                      item.status === "completed"
                        ? "active"
                        : item.status === "in-progress"
                          ? "learning"
                          : "planned"
                    }
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                    {item.status.replace("-", " ")}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
