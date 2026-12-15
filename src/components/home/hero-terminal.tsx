"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TerminalCard } from "@/components/shared/terminal-card";

export function HeroTerminal() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "React Native",
    "Next.js",
    "Tailwind CSS",
    "Git",
    "OWASP Top 10",
    "Burp Suite",
  ];

  return (
    <TerminalCard title="miguel@portfolio:~$ whoami" className="w-full">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        {/* Left Column: Portrait (35% on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-full lg:w-[35%] flex flex-col items-center justify-center shrink-0"
        >
          {/* Subtle emerald radial glow behind the portrait */}
          <div
            className="absolute inset-0 -z-10 bg-emerald/5 blur-3xl rounded-full translate-y-4"
            aria-hidden="true"
          />

          <div className="relative aspect-[3/4] w-full max-w-[220px] lg:max-w-none overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
            <Image
              src="/images/profile.jpg"
              alt="Professional portrait of Miguel Sevillano"
              fill
              priority
              sizes="(max-width: 768px) 220px, 300px"
              className="object-cover object-center"
            />
          </div>
        </motion.div>

        {/* Right Column: Terminal Content (65% on desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="flex-1 space-y-4 text-sm font-mono"
        >
          <div>
            <p className="text-emerald font-semibold">{"> name:"}</p>
            <p className="text-text-primary pl-4">Miguel Sevillano</p>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> role:"}</p>
            <p className="text-text-primary pl-4">Frontend & Mobile Engineer</p>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> focus:"}</p>
            <p className="text-text-primary pl-4">Application Security & Hardening</p>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> location:"}</p>
            <p className="text-text-primary pl-4">Lima, Peru (Remote Worldwide)</p>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> specialty:"}</p>
            <p className="text-text-primary pl-4">
              Offensive Security & AppSec Hardening
            </p>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> skills:"}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1 pl-4 mt-1 text-xs">
              {skills.map((skill) => (
                <span key={skill} className="text-text-primary">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-emerald font-semibold">{"> goal:"}</p>
            <p className="text-text-primary pl-4 leading-relaxed text-xs sm:text-sm">
              Build and harden production web & mobile applications against
              real-world threats.
            </p>
          </div>

          {/* Blinking cursor */}
          <div className="pt-1 flex items-center gap-1">
            <span className="text-text-muted">{"> "}</span>
            <span
              className="inline-block h-4 w-2 bg-emerald animate-blink"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </TerminalCard>
  );
}
