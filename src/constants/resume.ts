export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Principle {
  title: string;
  description: string;
}

export const professionalSummary =
  "Frontend Engineer with a strong focus on security, performance, and scalable architecture. I build modern, user-centered web applications using React, TypeScript, and Next.js while actively studying cybersecurity and ethical hacking. Committed to writing clean, maintainable code and applying security best practices from the start.";

export const experiences: Experience[] = [
  {
    role: "Frontend Engineer",
    company: "Freelance / Independent",
    period: "2023 — Present",
    description:
      "Building production-quality web applications for clients, focusing on React ecosystems, responsive design, and secure development practices.",
    highlights: [
      "Developed multiple full-stack applications with React and Next.js",
      "Implemented responsive, accessible interfaces using Tailwind CSS",
      "Applied security best practices including input validation, XSS prevention, and OWASP guidelines",
      "Integrated RESTful APIs and managed application state with modern patterns",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
];

export const education: Education[] = [
  {
    degree: "Software Engineering Studies",
    institution: "Self-Directed & Online Platforms",
    period: "2022 — Present",
    description:
      "Intensive study of full-stack development, cybersecurity, and software engineering fundamentals through platforms including freeCodeCamp, Udemy, TryHackMe, and Hack The Box.",
  },
];

export const specializations = [
  {
    title: "Frontend Development",
    description:
      "React, Next.js, TypeScript, Tailwind CSS — building modern, performant user interfaces.",
  },
  {
    title: "Application Security",
    description:
      "OWASP Top 10, secure coding practices, authentication patterns, and vulnerability analysis.",
  },
  {
    title: "Cybersecurity Foundations",
    description:
      "Ethical hacking, penetration testing, OSINT, network security, and incident response fundamentals.",
  },
];

export const engineeringPrinciples: Principle[] = [
  {
    title: "Security First",
    description:
      "Every feature is built with security considerations from the ground up, not as an afterthought.",
  },
  {
    title: "Clean Code",
    description:
      "Readable, maintainable code with clear naming, consistent patterns, and comprehensive documentation.",
  },
  {
    title: "Performance Matters",
    description:
      "Optimized rendering, lazy loading, and efficient data handling for the best user experience.",
  },
  {
    title: "Accessibility by Default",
    description:
      "Semantic HTML, ARIA attributes, keyboard navigation, and color contrast compliance.",
  },
  {
    title: "Continuous Learning",
    description:
      "Staying current with technologies, security practices, and industry standards.",
  },
  {
    title: "Honest Engineering",
    description:
      "Never overstating capabilities. Representing skills and experience accurately.",
  },
];

export interface RoadmapItem {
  title: string;
  status: "completed" | "in-progress" | "planned";
  description: string;
}

export const learningRoadmap: RoadmapItem[] = [
  {
    title: "React & TypeScript Mastery",
    status: "completed",
    description:
      "Advanced React patterns, hooks, TypeScript generics, and Next.js App Router.",
  },
  {
    title: "Node.js & Backend Fundamentals",
    status: "in-progress",
    description:
      "Express, NestJS, REST APIs, authentication, and database management.",
  },
  {
    title: "Cybersecurity Foundations",
    status: "in-progress",
    description:
      "TryHackMe, Hack The Box, OWASP Top 10, and ethical hacking fundamentals.",
  },
  {
    title: "eJPT Certification",
    status: "planned",
    description: "INE Junior Penetration Tester certification preparation.",
  },
  {
    title: "PNPT Certification",
    status: "planned",
    description: "TCM Security Practical Network Penetration Tester.",
  },
  {
    title: "Application Security Engineering",
    status: "planned",
    description:
      "Full-time transition to application security with focus on secure SDLC.",
  },
];

export const technicalCapabilities = {
  languages: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Python", "SQL"],
  frontend: ["React", "React Native", "Next.js", "Tailwind CSS"],
  backend: ["Node.js", "Express", "NestJS"],
  databases: ["PostgreSQL", "MongoDB"],
  protocols: ["HTTP/HTTPS", "REST APIs", "JSON", "WebSockets"],
  devtools: ["Git", "GitHub", "Docker", "VS Code", "Linux"],
  cloud: ["AWS Foundations"],
  security: ["Burp Suite", "Nmap", "Metasploit", "OWASP", "ISO 27001", "NIST"],
  osint: [
    "Information Gathering",
    "Web Enumeration",
    "Technology Fingerprinting",
    "Open Source Intelligence",
  ],
};
