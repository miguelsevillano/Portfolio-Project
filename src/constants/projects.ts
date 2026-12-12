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
      "Analytics dashboard for financial operations and transactions.",
    longDescription:
      "A comprehensive analytics dashboard built for monitoring financial operations, transaction flows, and key performance indicators in real-time.",
    image: "/images/projects/fintech-dashboard.png",
    technologies: ["React", "TypeScript", "Recharts", "Tailwind"],
    category: "frontend",
    featured: true,
    github: "https://github.com/miguelsevillano/fintech-dashboard",
    liveDemo: "#",
    overview:
      "This project implements a modern fintech dashboard with real-time data visualization, transaction monitoring, and comprehensive analytics views. Built with a focus on performance and user experience.",
    architecture:
      "Component-based architecture using React with TypeScript. State management through React hooks and context. Data layer abstracted through custom hooks for API integration. Recharts for data visualization with custom theme integration.",
    security:
      "Implements input sanitization on all user inputs, XSS prevention through React's built-in escaping, secure API communication patterns, and role-based access control structure.",
    lessonsLearned: [
      "Optimizing chart rendering for large datasets",
      "Implementing accessible data visualizations",
      "Managing complex state across dashboard views",
      "Building responsive layouts for data-dense interfaces",
    ],
    futureImprovements: [
      "WebSocket integration for real-time updates",
      "Advanced filtering and export capabilities",
      "Dark/light theme toggle",
      "Performance monitoring dashboard",
    ],
  },
  {
    slug: "fraud-investigation-platform",
    title: "Fraud Investigation Platform",
    description: "Tool for monitoring and analyzing suspicious activities.",
    longDescription:
      "A security-focused platform designed for fraud analysts to monitor, investigate, and report suspicious activities across multiple data sources.",
    image: "/images/projects/fraud-investigation.png",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/miguelsevillano/fraud-investigation",
    liveDemo: "#",
    overview:
      "Built for fraud analysts to investigate suspicious patterns, track cases, and generate reports. Integrates multiple data sources with real-time alerting capabilities.",
    architecture:
      "Full-stack architecture with React frontend and Node.js/Express backend. MongoDB for flexible document storage of investigation cases. Socket.io for real-time notifications and live case updates.",
    security:
      "JWT-based authentication, rate limiting on all API endpoints, input validation with Zod, secure session management, and audit logging for all investigation actions.",
    lessonsLearned: [
      "Designing for security-sensitive workflows",
      "Real-time data synchronization patterns",
      "Building intuitive investigation interfaces",
      "Implementing audit trails and compliance logging",
    ],
    futureImprovements: [
      "Machine learning for anomaly detection",
      "Integration with external threat intelligence APIs",
      "Advanced graph visualization for relationship mapping",
      "Automated report generation",
    ],
  },
  {
    slug: "secure-authentication-service",
    title: "Secure Authentication Service",
    description:
      "Authentication service with JWT, 2FA, refresh tokens and sessions.",
    longDescription:
      "A production-ready authentication microservice implementing industry-standard security practices including JWT, 2FA, refresh token rotation, and secure session management.",
    image: "/images/projects/secure-auth.png",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    category: "security",
    featured: true,
    github: "https://github.com/miguelsevillano/secure-auth-service",
    liveDemo: "#",
    overview:
      "A standalone authentication service built with security-first principles. Implements JWT with refresh token rotation, optional 2FA via TOTP, and comprehensive session management.",
    architecture:
      "Microservice architecture built on Express.js. MongoDB for user and session storage. Redis for token blacklisting and rate limiting. Middleware-based security layer with Helmet and CORS configuration.",
    security:
      "OWASP-compliant authentication flow, bcrypt password hashing, refresh token rotation, TOTP-based 2FA, rate limiting, CORS configuration, security headers via Helmet, and comprehensive input validation.",
    lessonsLearned: [
      "Implementing secure token rotation patterns",
      "Understanding OWASP authentication guidelines",
      "Building middleware chains for security layers",
      "Testing authentication edge cases",
    ],
    futureImprovements: [
      "OAuth 2.0 / OpenID Connect provider",
      "WebAuthn / Passkey support",
      "Account recovery flow improvements",
      "Admin dashboard for user management",
    ],
  },
  {
    slug: "digital-wallet-mobile",
    title: "Digital Wallet (Mobile)",
    description: "Mobile wallet app built with React Native and secure APIs.",
    longDescription:
      "A cross-platform mobile wallet application built with React Native, featuring secure transaction handling, biometric authentication, and a clean financial interface.",
    image: "/images/projects/digital-wallet.png",
    technologies: ["React Native", "Expo", "TypeScript"],
    category: "mobile",
    featured: true,
    github: "https://github.com/miguelsevillano/digital-wallet",
    liveDemo: "#",
    overview:
      "A mobile digital wallet application enabling users to manage finances, send/receive money, and track spending with an intuitive mobile-first interface.",
    architecture:
      "React Native with Expo for cross-platform development. TypeScript for type safety. Secure local storage with encrypted keychain. RESTful API integration with token-based authentication.",
    security:
      "Biometric authentication integration, encrypted local storage, certificate pinning for API calls, secure keychain for sensitive data, and transaction signing.",
    lessonsLearned: [
      "Mobile-specific security considerations",
      "Building smooth financial transaction UIs",
      "Cross-platform development trade-offs",
      "Implementing biometric authentication",
    ],
    futureImprovements: [
      "NFC payment integration",
      "Cryptocurrency wallet support",
      "Budget tracking and insights",
      "Push notification for transactions",
    ],
  },
];
