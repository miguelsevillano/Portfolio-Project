"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { technologies } from "@/constants/tech-stack";
import { SectionLabel } from "@/components/shared/section-label";

export function TechOverview() {
  return (
    <section className="border-t border-border-subtle py-16">
      <div className="section-container">
        <SectionLabel>Technologies & Tools</SectionLabel>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-8 flex flex-wrap gap-3"
        >
          {technologies.map((tech) => (
            <motion.span
              key={tech.name}
              variants={staggerItem}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/60 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
            >
              <TechIcon name={tech.icon || ""} />
              {tech.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Minimal colored dot as tech icon placeholder */
function TechIcon({ name }: { name: string }) {
  const colorMap: Record<string, string> = {
    html: "bg-orange-500",
    css: "bg-blue-400",
    js: "bg-yellow-400",
    ts: "bg-blue-500",
    react: "bg-cyan-400",
    nextjs: "bg-white",
    tailwind: "bg-teal-400",
    git: "bg-orange-600",
    owasp: "bg-emerald",
    burp: "bg-orange-500",
  };

  return (
    <span
      className={`h-2.5 w-2.5 rounded-full ${colorMap[name] || "bg-text-muted"}`}
      aria-hidden="true"
    />
  );
}
