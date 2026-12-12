"use client";

import { motion } from "framer-motion";
import { BookOpen, Target, Trophy } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionLabel } from "@/components/shared/section-label";

interface LearningTrack {
  title: string;
  platform: string;
  focus: string;
  icon: React.ElementType;
  status: string;
}

const learningTracks: LearningTrack[] = [
  {
    title: "Hack The Box",
    platform: "HTB Academy & Labs",
    focus: "Penetration Testing, Privilege Escalation",
    icon: Target,
    status: "Active",
  },
  {
    title: "TryHackMe",
    platform: "Learning Paths",
    focus: "Pre-Security, Offensive Pentesting",
    icon: BookOpen,
    status: "Active",
  },
  {
    title: "Certifications",
    platform: "INE, TCM Security",
    focus: "eJPT, PNPT Preparation",
    icon: Trophy,
    status: "Planned",
  },
];

export function CurrentLearning() {
  return (
    <section className="border-t border-border-subtle py-16 lg:py-20">
      <div className="section-container">
        <SectionLabel>Current Learning</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-text-primary">
          Active Learning Tracks
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {learningTracks.map((track) => (
            <motion.div key={track.title} variants={staggerItem}>
              <GlassCard className="h-full p-5">
                <div className="flex items-center justify-between">
                  <track.icon
                    size={22}
                    className="text-emerald"
                    strokeWidth={1.5}
                  />
                  <span className="rounded-full bg-emerald-muted px-2.5 py-0.5 text-[10px] font-semibold text-emerald">
                    {track.status}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-text-primary">
                  {track.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">{track.platform}</p>
                <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                  {track.focus}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
