import type { LucideIcon } from "lucide-react";
import { Code2, ShieldCheck, Smartphone, Search } from "lucide-react";

export interface FeaturePillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const featurePillars: FeaturePillar[] = [
  {
    icon: Code2,
    title: "Web & SaaS Engineering",
    description:
      "Production-grade React, Next.js and TypeScript applications built for performance, scale and maintainability.",
  },
  {
    icon: Smartphone,
    title: "Mobile Engineering",
    description:
      "Cross-platform iOS & Android apps with React Native and Expo, with secure storage and biometric auth.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description:
      "OWASP Top 10 controls, hardened authentication and session management embedded from the first commit.",
  },
  {
    icon: Search,
    title: "Offensive Verification",
    description:
      "Dynamic analysis with Burp Suite to validate access controls, sessions and API traffic before release.",
  },
];

export type TechCategory =
  | "language"
  | "frontend"
  | "mobile"
  | "devops"
  | "security";

export interface TechItem {
  name: string;
  category: TechCategory;
  icon?: string;
}

export const technologies: TechItem[] = [
  { name: "HTML5", category: "language", icon: "html" },
  { name: "CSS3", category: "language", icon: "css" },
  { name: "JavaScript", category: "language", icon: "js" },
  { name: "TypeScript", category: "language", icon: "ts" },
  { name: "React", category: "frontend", icon: "react" },
  { name: "Next.js", category: "frontend", icon: "nextjs" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwind" },
  { name: "React Native", category: "mobile", icon: "react" },
  { name: "Git", category: "devops", icon: "git" },
  { name: "OWASP Top 10", category: "security", icon: "owasp" },
  { name: "Burp Suite", category: "security", icon: "burp" },
];

export type AppSecCapabilityStatus = "active";

export interface AppSecCapability {
  name: string;
  status: AppSecCapabilityStatus;
}

export const appsecCapabilities: AppSecCapability[] = [
  { name: "OWASP Top 10 Compliance", status: "active" },
  { name: "XSS / CSRF / SQLi Mitigation", status: "active" },
  { name: "Hardened Auth & Session Management", status: "active" },
  { name: "Burp Suite Dynamic Analysis", status: "active" },
  { name: "Encrypted Mobile Storage (Keychain / Keystore)", status: "active" },
  { name: "Production-Grade TypeScript", status: "active" },
];

export const heroTerminalData = {
  prompt: "miguel@portfolio:~$ whoami",
  entries: [
    { key: "name", value: "Miguel Sevillano" },
    { key: "role", value: "Frontend & Mobile Engineer" },
    { key: "focus", value: "Application Security & Hardening" },
    { key: "location", value: "Lima, Peru (Remote Worldwide)" },
    { key: "specialty", value: "Offensive Security & AppSec Hardening" },
  ],
  skills: [
    "HTML5, CSS3, JavaScript, TypeScript",
    "React, React Native, Next.js, Tailwind CSS",
    "Git, OWASP Top 10, Burp Suite",
  ],
  goals: [
    "Build and harden production web & mobile apps",
    "against real-world threats.",
  ],
};

export const heroBadges = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "OWASP Top 10",
  "Burp Suite",
];
