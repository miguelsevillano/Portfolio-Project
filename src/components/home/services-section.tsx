"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Smartphone, ShieldCheck, ArrowRight } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionLabel } from "@/components/shared/section-label";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  deliverables: string[];
}

const services: Service[] = [
  {
    icon: Globe,
    title: "Web & SaaS Development",
    description:
      "Production-grade web platforms and SaaS products built with React, Next.js and TypeScript for scale, performance and maintainability.",
    deliverables: [
      "React / Next.js / TypeScript",
      "Tailwind CSS design systems",
      "SSR/SSG & API integration",
    ],
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    description:
      "Native iOS & Android applications with React Native and Expo, shipping biometric authentication and encrypted local storage by default.",
    deliverables: [
      "React Native / Expo",
      "Biometric authentication",
      "Secure Keychain / Keystore",
    ],
  },
  {
    icon: ShieldCheck,
    title: "AppSec Audit & Hardening",
    description:
      "Application security audits grounded in OWASP Top 10 with dynamic analysis in Burp Suite, session hardening and real vulnerability remediation.",
    deliverables: [
      "OWASP Top 10 assessment",
      "Burp Suite dynamic testing",
      "XSS / CSRF / SQLi remediation",
    ],
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-border-subtle py-16 lg:py-20"
    >
      <div className="section-container">
        <SectionLabel>Services</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-text-primary sm:text-3xl">
          Engineering & Security Services
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
          End-to-end delivery of hardened web and mobile products — from first
          threat model to production handoff.
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={staggerItem}>
              <GlassCard className="h-full p-6">
                <service.icon
                  size={24}
                  className="text-emerald"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 text-base font-bold text-text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-text-secondary"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald transition-colors hover:text-emerald-hover"
          >
            Request a scope for your project
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
