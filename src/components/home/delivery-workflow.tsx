"use client";

import { motion } from "framer-motion";
import { Search, Code2, ShieldCheck, Rocket } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionLabel } from "@/components/shared/section-label";

interface Phase {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
}

const phases: Phase[] = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Threat Modeling",
    description:
      "Business goals, attack surface and threat model defined before a single line of code — so security shapes the architecture, not the other way around.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Agile Development",
    description:
      "Iterative delivery in React, Next.js or React Native with secure coding patterns, typed contracts and hardening applied from the first commit.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Security Verification",
    description:
      "Dynamic analysis with Burp Suite: HTTP/API traffic inspection, access control and session validation, plus OWASP Top 10 testing and remediation.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deployment & Handoff",
    description:
      "Hardened headers and configuration, technical documentation, knowledge transfer to your team and post-launch support.",
  },
];

export function DeliveryWorkflow() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionLabel>Delivery Workflow</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-text-primary sm:text-3xl">
          From Threat Model to Production
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
          A transparent, security-first process that keeps you informed at every
          stage.
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {phases.map((phase) => (
            <motion.div key={phase.number} variants={staggerItem}>
              <GlassCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <phase.icon
                    size={22}
                    className="text-emerald"
                    strokeWidth={1.5}
                  />
                  <span className="text-xs font-bold text-text-muted">
                    {phase.number}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-text-primary">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {phase.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
