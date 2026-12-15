export interface Lab {
  slug: string;
  title: string;
  description: string;
  icon: string; // Stored as a string name to prevent server-client boundary function serialization issues
  category: string;
  status: "active" | "coming-soon";
  itemCount: number;
  content: string;
  tools: string[];
  resources: string[];
}

export const labs: Lab[] = [
  {
    slug: "hack-the-box",
    title: "Hack The Box",
    description:
      "Documented Hack The Box engagements covering enumeration, exploitation, and privilege escalation methodologies.",
    icon: "server",
    category: "Penetration Testing",
    status: "active",
    itemCount: 0,
    content:
      "Detailed writeups of HTB machines covering enumeration, exploitation, and privilege escalation techniques. Each writeup documents the methodology, tools used, and key findings.",
    tools: ["Nmap", "Burp Suite", "Metasploit", "Gobuster", "LinPEAS"],
    resources: [
      "HTB Academy",
      "OSCP Preparation",
      "Linux Privilege Escalation",
    ],
  },
  {
    slug: "tryhackme",
    title: "TryHackMe",
    description:
      "Hands-on offensive security practice: completed rooms and applied methodology notes.",
    icon: "globe",
    category: "Hands-On Practice",
    status: "active",
    itemCount: 0,
    content:
      "Applied offensive security practice through TryHackMe, including Offensive Pentesting and web application attack techniques. Methodologies and key takeaways from each engagement.",
    tools: ["TryHackMe Platform", "OpenVPN", "Kali Linux", "CyberChef"],
    resources: [
      "Pre-Security Path",
      "Complete Beginner Path",
      "Offensive Pentesting Path",
    ],
  },
  {
    slug: "osint",
    title: "OSINT",
    description:
      "Open Source Intelligence techniques, tools, and methodology documentation.",
    icon: "search",
    category: "Intelligence Gathering",
    status: "active",
    itemCount: 0,
    content:
      "Documentation of OSINT techniques including information gathering, technology fingerprinting, web enumeration, and open source intelligence methodologies.",
    tools: ["Shodan", "theHarvester", "Maltego", "Recon-ng", "SpiderFoot"],
    resources: [
      "OSINT Framework",
      "Google Dorking",
      "Social Media Intelligence",
    ],
  },
  {
    slug: "web-security",
    title: "Web Security",
    description:
      "OWASP Top 10, web vulnerability research, and application security assessments.",
    icon: "shield",
    category: "Application Security",
    status: "active",
    itemCount: 0,
    content:
      "In-depth research on web security vulnerabilities from the OWASP Top 10, including XSS, SQL Injection, CSRF, and SSRF. Documented testing methodologies and remediation guidance.",
    tools: ["Burp Suite", "OWASP ZAP", "SQLMap", "XSStrike", "Postman"],
    resources: ["OWASP Top 10", "PortSwigger Web Security Academy", "DVWA"],
  },
  {
    slug: "writeups",
    title: "Writeups",
    description:
      "Detailed security writeups, vulnerability reports, and CTF solutions.",
    icon: "file-text",
    category: "Documentation",
    status: "coming-soon",
    itemCount: 0,
    content:
      "Comprehensive writeups of security challenges, CTF competitions, and vulnerability research. Each writeup follows a structured format documenting methodology and findings.",
    tools: ["Markdown", "Obsidian", "Screenshots", "Diagrams"],
    resources: ["CTFtime", "HackTheBox Writeups", "Security Blogs"],
  },
  {
    slug: "secure-coding",
    title: "Secure Coding",
    description:
      "Secure development practices, code review patterns, and vulnerability prevention.",
    icon: "code-2",
    category: "Development Security",
    status: "coming-soon",
    itemCount: 0,
    content:
      "Best practices for writing secure code, including input validation, output encoding, authentication patterns, and common vulnerability prevention techniques.",
    tools: ["ESLint Security Plugins", "SonarQube", "npm audit", "Snyk"],
    resources: [
      "OWASP Secure Coding Practices",
      "CWE Top 25",
      "SANS Secure Coding",
    ],
  },
  {
    slug: "cheat-sheets",
    title: "Cheat Sheets",
    description:
      "Quick reference guides for security tools, commands, and methodologies.",
    icon: "book-open",
    category: "Reference",
    status: "coming-soon",
    itemCount: 0,
    content:
      "Quick reference guides covering common security tools, Linux commands, network protocols, and pentesting methodologies.",
    tools: ["Nmap", "Metasploit", "Burp Suite", "Linux CLI"],
    resources: [
      "OWASP Cheat Sheet Series",
      "HackTricks",
      "PayloadsAllTheThings",
    ],
  },
  {
    slug: "future-labs",
    title: "Future Labs",
    description:
      "Upcoming lab content, experiments, and security research areas.",
    icon: "rocket",
    category: "Upcoming",
    status: "coming-soon",
    itemCount: 0,
    content:
      "Planned lab content including cloud security, API security testing, mobile application security, and advanced exploitation techniques.",
    tools: ["To be determined"],
    resources: ["Research in progress"],
  },
];
