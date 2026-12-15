export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: "frontend" | "fullstack" | "security" | "mobile";
  featured: boolean;
  github?: string;
  liveDemo?: string;
  overview: string;
  architecture: string;
  security: string;
  lessonsLearned: string[];
  futureImprovements: string[];
}

export const projects: Project[] = [
  {
    slug: "fintech-dashboard",
    title: "Fintech Dashboard",
    description:
      "Hardened analytics platform for real-time financial operations with strict XSS and CSRF controls.",
    longDescription:
      "A production-grade dashboard for monitoring treasury operations, transaction flows and KPIs in real time — engineered to reduce attack surface while keeping operators fast and informed.",
    image: "/images/projects/fintech-dashboard.png",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "OWASP Top 10"],
    category: "frontend",
    featured: true,
    github: "https://github.com/miguelsevillano/fintech-dashboard",
    liveDemo: "#",
    overview:
      "Delivered a real-time fintech dashboard focused on operational visibility and risk reduction. Every user input is typed, validated and output-encoded, with a Content Security Policy and role-based access control protecting sensitive financial flows.",
    architecture:
      "Component-based React architecture on Next.js with strict TypeScript contracts. A custom data layer centralizes API integration and enforces authorization checks server-side, while Tailwind CSS keeps the data-dense interface responsive and accessible.",
    security:
      "Mitigates XSS through output encoding, CSP and sanitization of all user-controlled data; defends against CSRF on every state-changing request; enforces RBAC and input validation to protect treasury operations.",
    lessonsLearned: [
      "Reduced XSS exposure across all data-heavy views",
      "Locked down state-changing actions against CSRF",
      "Shipped accessible, responsive visualizations for analysts",
      "Hardened API boundaries with typed contracts and RBAC",
    ],
    futureImprovements: [
      "WebSocket streaming with authenticated, rate-limited channels",
      "Granular audit logging for compliance reporting",
      "Advanced export with server-side authorization",
      "Anomaly alerting for suspicious transaction patterns",
    ],
  },
  {
    slug: "fraud-investigation-platform",
    title: "Fraud Investigation Platform",
    description:
      "Case-management platform for fraud analysts with SQLi/NoSQLi protection and full audit trails.",
    longDescription:
      "An operational platform that lets fraud teams monitor, investigate and report suspicious activity across multiple data sources — built to reduce false positives and preserve a complete audit trail.",
    image: "/images/projects/fraud-investigation.png",
    technologies: ["React", "Next.js", "TypeScript", "OWASP Top 10", "Burp Suite"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/miguelsevillano/fraud-investigation",
    liveDemo: "#",
    overview:
      "Delivered a security-sensitive investigation workspace for fraud analysts. Real-time alerting is paired with strict schema validation and parameterized queries to eliminate injection risk, while every action is logged for compliance.",
    architecture:
      "React/Next.js frontend over a typed API layer with strict schema validation. Parameterized data access prevents SQL/NoSQL injection, and real-time updates are delivered over authenticated, rate-limited channels.",
    security:
      "Eliminates SQLi/NoSQLi via parameterized queries and schema validation; mitigates XSS/CSRF across investigation flows; protects sessions against hijacking and enforces audit logging on every privileged action.",
    lessonsLearned: [
      "Removed injection risk with parameterized queries and typed schemas",
      "Hardened analyst sessions against hijacking",
      "Reduced false positives with cleaner case workflows",
      "Delivered compliance-grade audit trails",
    ],
    futureImprovements: [
      "Anomaly detection scoring for faster triage",
      "Threat intelligence feed integration",
      "Relationship graph visualization for case mapping",
      "Automated, compliance-ready report generation",
    ],
  },
  {
    slug: "secure-authentication-service",
    title: "Secure Authentication Service",
    description:
      "Identity service with JWT, 2FA, refresh-token rotation and hardened session handling.",
    longDescription:
      "A production-ready authentication service that lowers onboarding friction without compromising security — JWT with refresh-token rotation, 2FA and hardened session management.",
    image: "/images/projects/secure-auth.png",
    technologies: ["TypeScript", "React", "OWASP Top 10", "Burp Suite"],
    category: "security",
    featured: true,
    github: "https://github.com/miguelsevillano/secure-auth-service",
    liveDemo: "#",
    overview:
      "Built a security-first identity service that reduces credential-stuffing and session-hijacking risk. Auth flows were dynamically verified with Burp Suite against OWASP Top 10 controls before production.",
    architecture:
      "Microservice identity layer with token rotation, server-side session storage and middleware-driven security controls. Verification included Burp Suite traffic analysis to validate cookies, headers and token lifecycles.",
    security:
      "Defends against CSRF with SameSite/HttpOnly/Secure cookies, mitigates brute-force and credential stuffing via rate limiting, and enforces OWASP Top 10 alignment with bcrypt hashing and refresh-token rotation.",
    lessonsLearned: [
      "Verified OWASP Top 10 controls with Burp Suite testing",
      "Hardened sessions and cookies against hijacking",
      "Reduced account-takeover risk with 2FA and rotation",
      "Shipped an identity layer ready for client onboarding",
    ],
    futureImprovements: [
      "OAuth 2.0 / OpenID Connect provider",
      "WebAuthn / Passkey support",
      "Enhanced account recovery with out-of-band verification",
      "Admin dashboard for user and session management",
    ],
  },
  {
    slug: "digital-wallet-mobile",
    title: "Digital Wallet (Mobile)",
    description:
      "React Native wallet with biometric auth and encrypted on-device storage.",
    longDescription:
      "A cross-platform React Native wallet with secure transaction handling, biometric authentication and encrypted on-device storage — built for production financial use.",
    image: "/images/projects/digital-wallet.png",
    technologies: ["React Native", "Expo", "TypeScript", "OWASP Top 10", "Burp Suite"],
    category: "mobile",
    featured: true,
    github: "https://github.com/miguelsevillano/digital-wallet",
    liveDemo: "#",
    overview:
      "Delivered a mobile wallet that protects credentials and tokens in the OS keychain/keystore, prevents data leakage in cache and logs, and secures API traffic verified with Burp Suite.",
    architecture:
      "React Native with Expo for iOS and Android, TypeScript for type safety, and encrypted keychain/keystore for sensitive data. Token-based API auth is paired with certificate pinning and traffic verification.",
    security:
      "Uses biometric authentication and encrypted local storage; prevents credential leakage in cache/logs; pins certificates and verifies API traffic with Burp Suite to protect transactions end-to-end.",
    lessonsLearned: [
      "Secured on-device storage with keychain/keystore encryption",
      "Eliminated sensitive data leakage in cache and logs",
      "Verified mobile API traffic with Burp Suite",
      "Shipped a production-ready cross-platform wallet",
    ],
    futureImprovements: [
      "NFC payment integration",
      "Multi-currency and crypto wallet support",
      "Budget tracking and spending insights",
      "Push notifications with secure delivery",
    ],
  },
];
