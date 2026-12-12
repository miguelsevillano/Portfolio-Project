import type { LucideIcon } from "lucide-react";
import { Code2, ShieldCheck, Lock, TrendingUp } from "lucide-react";

export interface FeaturePillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const featurePillars: FeaturePillar[] = [
  {
    icon: Code2,
    title: "Development",
    description:
      "Building fast, responsive and accessible web applications with modern technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description:
      "Applying security best practices in every layer of the application from day one.",
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    description:
      "Learning, practicing and sharing knowledge about offensive security and pentesting.",
  },
  {
    icon: TrendingUp,
    title: "Always Improving",
    description:
      "Continuous learner with a growth mindset and passion for technology.",
  },
];

export type TechCategory =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "security"
  | "protocol";

export interface TechItem {
  name: string;
  category: TechCategory;
  icon?: string;
}

export const technologies: TechItem[] = [
  { name: "JavaScript", category: "language", icon: "js" },
  { name: "TypeScript", category: "language", icon: "ts" },
  { name: "Python", category: "language", icon: "python" },
  { name: "HTML5", category: "language", icon: "html" },
  { name: "CSS3", category: "language", icon: "css" },
  { name: "SQL", category: "language", icon: "sql" },
  { name: "React", category: "frontend", icon: "react" },
  { name: "React Native", category: "frontend", icon: "react" },
  { name: "Next.js", category: "frontend", icon: "nextjs" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwind" },
  { name: "Node.js", category: "backend", icon: "nodejs" },
  { name: "Express", category: "backend", icon: "express" },
  { name: "NestJS", category: "backend", icon: "nestjs" },
  { name: "PostgreSQL", category: "database", icon: "postgresql" },
  { name: "MongoDB", category: "database", icon: "mongodb" },
  { name: "Git", category: "devops", icon: "git" },
  { name: "Docker", category: "devops", icon: "docker" },
  { name: "AWS", category: "devops", icon: "aws" },
  { name: "OWASP", category: "security", icon: "owasp" },
  { name: "Burp Suite", category: "security", icon: "burp" },
  { name: "Nmap", category: "security", icon: "nmap" },
  { name: "Wireshark", category: "security", icon: "wireshark" },
  { name: "Metasploit", category: "security", icon: "metasploit" },
];

export type SecurityJourneyStatus = "active" | "learning" | "planned";

export interface SecurityJourneyItem {
  name: string;
  status: SecurityJourneyStatus;
}

export const securityJourney: SecurityJourneyItem[] = [
  { name: "React & JavaScript", status: "active" },
  { name: "TypeScript", status: "active" },
  { name: "React Native", status: "active" },
  { name: "Node.js & Express", status: "learning" },
  { name: "Docker", status: "learning" },
  { name: "AWS (Cloud)", status: "learning" },
  { name: "DevSecOps", status: "planned" },
  { name: "eJPT Certification", status: "planned" },
  { name: "PNPT Certification", status: "planned" },
  { name: "Application Security Engineer", status: "planned" },
];

export const heroTerminalData = {
  prompt: "miguel@portfolio:~$ whoami",
  entries: [
    { key: "name", value: "Miguel Sevillano" },
    { key: "role", value: "Frontend Engineer" },
    { key: "focus", value: "Secure Web Development" },
    { key: "location", value: "Lima, Peru" },
    { key: "learning", value: "Cybersecurity & Ethical Hacking" },
  ],
  skills: [
    "JavaScript, TypeScript, React, Next.js",
    "Tailwind CSS, Node.js, Express, MongoDB",
    "Git, Docker, OWASP, Secure Coding",
  ],
  goals: [
    "Build secure digital products",
    "and help make the web a safer place.",
  ],
};

export const heroBadges = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "OWASP",
];
