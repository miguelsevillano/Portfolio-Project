"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeInRight,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { siteConfig } from "@/constants/site-config";
import { heroBadges } from "@/constants/tech-stack";
import { TechBadge } from "@/components/shared/tech-badge";
import { HeroTerminal } from "./hero-terminal";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald/5 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[100px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="section-container flex min-h-screen items-center pb-20 pt-28 lg:pt-32">
        <div className="grid w-full gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Welcome badge */}
            <motion.p
              variants={staggerItem}
              className="text-sm font-semibold uppercase tracking-wider text-emerald"
            >
              Available for Freelance & AppSec Consulting
            </motion.p>

            {/* Heading */}
            <motion.h1
              variants={staggerItem}
              className="mt-6 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{siteConfig.name}.</span>
            </motion.h1>

            {/* Role */}
            <motion.p
              variants={staggerItem}
              className="mt-4 text-lg font-semibold text-text-secondary sm:text-xl"
            >
              Frontend & Mobile Engineer | Application Security Specialist
            </motion.p>

            {/* Description */}
            <motion.p
              variants={staggerItem}
              className="mt-4 max-w-lg text-base leading-relaxed text-text-muted"
            >
              I build hardened web and mobile applications — React, Next.js and
              React Native — with OWASP Top 10 controls, Burp Suite testing and
              robust authentication baked in from day one.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-sm font-semibold text-background transition-all hover:bg-emerald-hover hover:shadow-lg hover:shadow-emerald/20"
              >
                Start a Project
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface/50 px-7 py-3.5 text-sm font-semibold text-text-primary transition-all hover:border-border-hover hover:bg-surface-hover"
              >
                View My Projects
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Tech badges */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap gap-2"
            >
              {heroBadges.map((badge) => (
                <TechBadge key={badge} name={badge} />
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Terminal Card */}
          <motion.div variants={fadeInRight} initial="hidden" animate="visible">
            <HeroTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
