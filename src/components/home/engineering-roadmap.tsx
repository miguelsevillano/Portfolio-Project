"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionLabel } from "@/components/shared/section-label";
import { StatusIndicator } from "@/components/shared/status-indicator";

interface RoadmapEntry {
  title: string;
  description: string;
  status: "active" | "learning" | "planned";
  quarter: string;
}

const roadmap: RoadmapEntry[] = [
  {
    title: "React & TypeScript Mastery",
    description: "Advanced patterns, generics, Next.js App Router",
    status: "active",
    quarter: "Completed",
  },
  {
    title: "Backend Development",
    description: "Node.js, Express, NestJS, REST APIs",
    status: "learning",
    quarter: "In Progress",
  },
  {
    title: "Cybersecurity Foundations",
    description: "HTB, THM, OWASP, ethical hacking",
    status: "learning",
    quarter: "In Progress",
  },
  {
    title: "Cloud & DevOps",
    description: "AWS, Docker, CI/CD pipelines",
    status: "planned",
    quarter: "Q4 2025",
  },
  {
    title: "Security Certifications",
    description: "eJPT, PNPT preparation",
    status: "planned",
    quarter: "2026",
  },
  {
    title: "Application Security",
    description: "Secure SDLC, penetration testing, AppSec role",
    status: "planned",
    quarter: "2026+",
  },
];

export function EngineeringRoadmap() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionLabel>Engineering Roadmap</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-text-primary sm:text-3xl">
          Current Engineering Path
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
          A transparent look at my technical growth trajectory, from current
          focus to future goals.
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {roadmap.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <GlassCard className="h-full p-5">
                <div className="flex items-center justify-between">
                  <StatusIndicator status={item.status} showLabel />
                  <span className="text-xs font-medium text-text-muted">
                    {item.quarter}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
