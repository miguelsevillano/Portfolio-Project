# PROJECT ATLAS: SYSTEM ARCHITECTURE & ENGINEERING SPECIFICATION

---

**Document Status:** Approved Source of Truth  
**Last Updated:** December 2026  
**Authors:** Senior Engineering Team (Principal Architect, Senior UX Designer, Lead DevSecOps, QA Lead)

---

## 1. Project Vision

Atlas is a freelance consulting portfolio for Miguel Sevillano — Frontend & Mobile Engineer | Application Security Specialist.

Rather than presenting projects as a traditional résumé, Atlas positions consulting work as production-ready software, technical documentation, AppSec research, engineering case studies and measurable business impact.

The platform communicates how Miguel delivers hardened web (React, Next.js, TypeScript) and mobile (React Native) applications, plus application security audits based on OWASP Top 10 and Burp Suite testing.

Every section should communicate craftsmanship, security rigor and client outcomes rather than self-promotion.

Atlas is built to demonstrate engineering thinking, secure development practices, maintainability and product quality.

The platform has four primary goals:

• Convert visitors into qualified consulting clients.

• Document engineering and security decisions.

• Showcase real-world projects and AppSec research labs.

• Communicate a clear, senior freelance service offering.

---

## 1a. Non Goals

Atlas is NOT intended to become:

• A personal blog

• A social network

• A template marketplace

• A generic developer portfolio

• A cybersecurity news website

• A dashboard overloaded with widgets

Atlas intentionally focuses on software engineering, technical documentation, application security research and engineering case studies.

Any future feature should support these goals.

Otherwise, it should not be implemented.

---

## 1b. Atlas Philosophy

Atlas is not measured by the number of technologies displayed.

Atlas is measured by the quality of its engineering.

Every component should exist for a reason.

Every animation should improve usability.

Every project should deliver measurable client value.

Every lab should document real research findings.

Every line of code should be maintainable.

Every security decision should be intentional.

The objective is not to build the largest portfolio.

The objective is to build software that reflects engineering excellence.

Less is more.

Build honestly.

Security by default.

Client outcomes first.

---

## 2. Engineering Principles

Every engineering decision must follow these principles.

• Security by Design

• Accessibility First

• Performance First

• Reusable Components

• Clean Architecture

• Documentation-Driven Development

• Maintainability over Cleverness

• Build Honestly

• Client Outcomes First

• Less is More

---

## 2b. Engineering Mindset

Atlas values engineering thinking over technology hype.

Frameworks change.

Engineering principles remain.

Technology is temporary.

Problem solving is permanent.

Always understand before implementing.

Always document before scaling.

Always simplify before optimizing.

---

## 3. Design Source of Truth

The approved Home page is the visual source of truth.

Every future page must inherit exactly the same design language.

Never redesign approved interfaces.

Maintain consistency in:

• Typography

• Grid

• Spacing

• Color Palette

• Cards

• Buttons

• Glassmorphism

• Shadows

• Border Radius

• Iconography

• Animation Style

• Visual Hierarchy

• Layout Rhythm

The user should immediately recognize that every page belongs to the same product.

---

## 4. UX Principles

- **High Performance Navigation:** Fluid transitions between views using Next.js App Router and Framer Motion layout animations.
- **Low Cognitive Friction:** Simple page structures, predictable interactive elements, and accessible focus outlines.
- **Responsive Adaptation:** Fluid layouts using flexbox, CSS grid, and media-query break-points. Design elements maintain visual priority from 320px mobile displays to 4K ultra-wide screens.
- **Informative Feedback:** Hover states must clarify interactivity (e.g., card shifts, border illumination, status pulse transitions).
- **Accessibility First:** Native HTML elements, descriptive labels, keyboard traversability, and visual indication of focus states.

---

## 5. Visual Identity

- **Color Palette (Dark Mode Base):**
  - `Background`: `#0A0F1A` (Deep dark navy/black)
  - `Surface (Cards/Overlays)`: `#0D1526` (Slightly elevated dark navy)
  - `Surface Hover/Elevated`: `#111B2E` (Interactive state highlight)
  - `Accent (Primary/Emerald)`: `#10B981` (Vibrant emerald green for indicators, highlights, and CTAs)
  - `Accent Hover`: `#34D399` (Softer mint green for hover animations)
  - `Border (Subtle)`: `rgba(255, 255, 255, 0.08)` (Thin borders for glassmorphic separation)
  - `Border Hover`: `rgba(255, 255, 255, 0.15)` (Active focus/hover state borders)
  - `Text Primary`: `#F1F5F9` (Off-white high contrast readable text)
  - `Text Secondary`: `#94A3B8` (Slate gray for descriptions and metadata)
  - `Text Muted`: `#64748B` (Darker slate for captions, footnotes, and disabled states)
- **Typography:**
  - `Sans-Serif Font`: Inter (system-ui) for all UI controls, paragraphs, headings, and lists.
  - `Monospace Font`: JetBrains Mono for code blocks, terminal outputs, and system metrics.
- **UI Details:**
  - `Card Radii`: `12px` (`rounded-xl`), `16px` (`rounded-2xl`).
  - `Borders`: 1px solid, low opacity.
  - `Glow Effects`: Soft shadows utilizing green alpha values (`rgba(16, 185, 129, 0.15)`) for highlighted active components.

---

## 5b. Design Philosophy

Atlas follows a calm interface philosophy.

The interface should never compete with the content.

Whitespace is part of the design.

Typography has priority over decoration.

Motion should improve usability.

Every element must have a reason to exist.

Minimalism is intentional.

Less is more.

---

## 6. Information Architecture

Atlas organizes information hierarchically to maximize readability and discovery.

```
[Navigation System]
 ├── Home (Hero, Feature Pillars, Services, Featured Projects, Tech Overview, Delivery Workflow, Footer)
 ├── Services (Web & SaaS, Mobile Apps, AppSec Audit & Hardening) — anchored section on Home
 ├── Projects (Project Index Grid) ──> [Project Case Studies] (Overview, Architecture, Security, Business Impact)
 ├── Labs (AppSec Research Index) ──> [Individual Labs] (Walkthroughs, Threat Logs, Tools, Writeups)
 └── Contact (Contact Info, Availability Status, Secure Message Form)
```

---

## 7. Site Structure

The platform enforces a flat, logical routing structure with Next.js App Router:

```
src/app/
 ├── layout.tsx                 # Root layout (Fonts, Meta, Header, Footer)
 ├── page.tsx                   # Homepage Component
 ├── projects/
 │    ├── page.tsx              # Project Grid Page
 │    └── [slug]/
 │         └── page.tsx         # Deep-dive Project Case Study Page
 ├── labs/
 │    ├── page.tsx              # Cybersecurity Lab Hub
 │    └── [slug]/
 │         └── page.tsx         # Individual Lab Details & Writeups
 └── contact/
      └── page.tsx              # Secure Contact Interface
```

---

## 8. Tech Stack

- **Core Framework:** Next.js 16 (App Router, Server Components where possible for fast TTFB).
- **UI Core:** React 19 (utilizing Server Actions, dynamic params hook/apis, and modern form state handling), TypeScript (Strict Mode).
- **Styling:** Tailwind CSS v4 (utilizing global CSS custom properties in `globals.css` with pure CSS theme overrides inside `@theme inline`).
- **Design Components:** Custom shadcn/ui headless Radix/Radix-compatible primitives.
- **Animations:** Framer Motion (restricted to GPU-accelerated layout transforms and opacity shifts for layout transitions).
- **Icons:** Lucide Icons (with custom high-performance SVG path mappings for GitHub and LinkedIn to save bundle overhead).
- **Form Management:** React Hook Form bound with Zod schemas for combined client/server schema validation.
- **Email Engine:** Resend API client invoked inside secure Next.js Server Actions.

---

## 8b. Architecture Decision Records

### ADR-001

- **Decision:** Use Next.js App Router.
- **Reason:** Improved routing, Server Components and SEO.

---

### ADR-002

- **Decision:** Use Tailwind CSS.
- **Reason:** Consistency, maintainability and scalability.

---

### ADR-003

- **Decision:** Dark Mode only.
- **Reason:** Developer identity, security aesthetics, and lower maintenance.

---

### ADR-004

- **Decision:** Use shadcn/ui.
- **Reason:** Composable and customizable components.

---

### ADR-005

- **Decision:** Component-Driven Architecture.
- **Reason:** Maximum reuse, easy maintenance, and scalable growth.

---

## 9. Folder Structure

A highly organized, domain-driven structure is maintained inside `src/`:

```
src/
 ├── app/                       # Routing layers, layouts, pages, and API handlers
 ├── components/                # Modular visual blocks
 │    ├── ui/                   # Unstyled headless shadcn/ui elements
 │    ├── layout/               # Header, Footer, MobileNav elements
 │    ├── shared/               # Reusable blocks (GlassCard, TerminalCard, TechBadge)
 │    ├── home/                 # Homepage sections (Hero, Services, Delivery Workflow)
 │    ├── projects/             # Case study presentation components
 │    ├── labs/                 # Labs presentation and writeup blocks
 │    └── contact/              # Form and feedback controls
 ├── constants/                 # Site configuration, project listings, and static datasets
 ├── hooks/                     # Custom shared React hooks
 ├── lib/                       # API clients, helpers, utility functions
 ├── types/                     # Shared TypeScript interface declarations
 └── styles/                    # Global styling assets and custom animations
```

---

## 10. Design System

The layout relies on custom components wrapped in utility layers to build the design system:

- **Glassmorphism Layer:** GlassCards combine a background transparency (`bg-surface/80`), a heavy backdrop blur filter (`backdrop-blur-xl`), and low-opacity borders to achieve high-depth layering.
- **Responsive Layout Wrapper:** Standardized section container class `section-container` enforces horizontal padding and center-alignment up to a maximum width of `1280px`.
- **State Highlighting:** Components dynamically react to mouse hover states and focus rings by altering background transparency, borders, and color tones.

---

## 11. Design Tokens

Tokens are declared globally inside `src/app/globals.css` as custom properties and mapped to the Tailwind config theme:

```css
:root {
  --background: #0A0F1A;
  --foreground: #F1F5F9;
  --card: #0D1526;
  --card-foreground: #F1F5F9;
  --primary: #10B981;
  --primary-foreground: #022C22;
  --border: rgba(255, 255, 255, 0.08);
  --input: rgba(255, 255, 255, 0.08);
  --ring: #10B981;

  --atlas-emerald: #10B981;
  --atlas-emerald-hover: #34D399;
  --atlas-emerald-muted: rgba(16, 185, 129, 0.1);
  --atlas-emerald-glow: rgba(16, 185, 129, 0.25);
  --atlas-surface: #0D1526;
  --atlas-surface-hover: #111B2E;

  --terminal-red: #FF5F57;
  --terminal-yellow: #FFBD2E;
  --terminal-green: #28CA41;
```

---

## 11b. Animation Guidelines

Animations must reinforce usability.

Never distract the user.

General Rules

• Duration: 150–300ms

• Easing: ease-out

• GPU Accelerated

• Respect prefers-reduced-motion

Hover

• Scale: maximum 1.02

• Translate Y: -4px

Cards

• Border glow

• Soft shadow

• Background transition

Page Transition

• Fade

• Slight upward motion

Never animate

• Width

• Height

• Margin

• Padding

• Position

Only animate transform and opacity whenever possible.

---

## 12. Component Library

The Design System should expose reusable UI primitives.

Core Components

• Button

• IconButton

• Badge

• SectionLabel

• Divider

Layout Components

• Navbar

• Footer

• Container

• Section

• Grid

Cards

• GlassCard

• TerminalCard

• ProjectCard

• LabCard

• StatCard

• TimelineCard

• ContactCard

Content Components

• Hero

• TechBadge

• Timeline

• ServicesSection

• DeliveryWorkflow

Forms

• ContactForm

• Input

• Textarea

• Select

Feedback

• EmptyState

• LoadingState

• ErrorState

• SuccessState

Never create duplicate components.

Always extend existing components.

---

## 12b. Component Lifecycle

Every reusable component must follow this lifecycle.

Design

↓

Implementation

↓

Accessibility Review

↓

QA Review

↓

Security Review

↓

Documentation

↓

Reuse

↓

Continuous Improvement

A reusable component is never considered finished.

It continuously evolves with the project.

---

## 13. Coding Standards

- **Strict Typing:** `any` type usage is forbidden. Explicit TypeScript definitions or interfaces are required for all structures. Every API signature must return typed dynamic responses.
- **Next.js 16 Async Params Standard:** Dynamic route params (e.g., `params`, `searchParams`) must be explicitly awaited as Promises inside page components, metadata generators, and layouts, adhering to the Next.js 16 specifications:
  ```typescript
  export default async function Page({
    params,
  }: {
    params: Promise<{ slug: string }>;
  }) {
    const { slug } = await params;
    // ...
  }
  ```
- **Component Composition Model:** Maintain a strict separation between Presentational Components (pure visual nodes) and Container Components (state holders / Server Actions).
- **Clean Component Structure:** Components must follow a strict layout: Imports, Type Interfaces, Helper Functions, Component Hook Initialization, Render Block.
- **Performance-Optimized Rendering:** Server Components by default. Keep `'use client'` tags restricted to interactive elements like modals, state toggles, and form inputs.
- **Resource Imports:** Unused files, logs, or diagnostic scripts must not be checked into production code. Imports must be clean and clean from unused dependencies.

---

## 14. Accessibility Standards

The system targets WCAG 2.1 Level AA compliance:

- **Keyboard Navigation:** All interactive cards, inputs, and links must have a visible `:focus-visible` state. Navigation menu items must be fully traversable via the Tab key.
- **Contrast Ratios:** Contrast between text assets and backgrounds must adhere to a minimum of `4.5:1` (implemented via slate gray secondary text and vibrant emerald highlights).
- **ARIA Properties:** Clear `aria-label` properties on icon-only links, inputs, and state buttons. Screen readers must understand expandable navigation drawers via the use of `aria-expanded` and semantic HTML structures.
- **Semantic Landmarks:** Pages must utilize semantic structure: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, and a single `<h1>` tag per page view.

---

## 15. Performance Standards

- **GPU Accelerated Transitions:** CSS transforms and opacities only. Do not animate layout properties (e.g., `height`, `width`, `margin`) to avoid page reflows.
- **Next-Generation Images:** All media files must utilize Next.js `<Image />` for auto-optimization, appropriate format sizing, and lazy loading.
- **Hydration Error Prevention Strategy:**
  - Avoid non-deterministic values (like date/time strings or dynamic browser metrics) during SSR rendering.
  - For components dependent on browser-only state (e.g., screen size, theme), use a two-step mount check or dynamic lazy loading with SSR disabled:
    ```typescript
    const ClientOnlyComponent = dynamic(() => import("./Component"), {
      ssr: false,
    });
    ```
  - Use a custom `useMounted` hook to delay rendering of layout components that contain client-only properties:
    ```typescript
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    ```
- **Bundle Optimization:** Tree-shake imports, use dynamic imports for heavy components, and ensure CSS rules do not duplicate.

---

## 16. SEO Standards

- **Unique Metadata:** Standardized use of Next.js `generateMetadata` for dynamic pages (e.g., case studies, lab walkthroughs) to supply search engines with high-quality titles and descriptions.
- **Open Graph Support:** Root configurations must support Open Graph and Twitter Card tags to ensure platform links render cleanly on social systems.
- **Crawl Accessibility:** Maintenance of auto-generated `sitemap.xml` and `robots.txt` paths inside the Next.js `src/app/` folder.
- **Structured Data:** Implementation of JSON-LD scripts on individual case studies and the service offering to output structured schema information.

---

## 17. QA Standards

All code modifications are audited by an automated internal QA checklist before consideration for deployment:

- **TypeScript Completeness:** Code must pass `npx tsc --noEmit` without error.
- **Lint Checking:** Strictly compliant with custom ESLint settings via `npx next lint`.
- **Hydration Validation:** Complete local production builds (`npm run build`) must execute cleanly.
- **Link Verification:** No dead links. All interior routing links must target valid slugs or absolute URLs.
- **Visual Fidelity:** Responsiveness checked at standard viewport widths: Mobile (`320px`), Tablet (`768px`), Desktop (`1024px`), Wide (`1440px`).

---

## 18. DevSecOps Standards

- **Secrets Safeguarding:** Zero API keys, database credentials, or email tokens in the version history. All configurations load dynamically via `.env` files.
- **HTTP Response Hardening:** Headers configuration inside `next.config.ts` must enforce security headers:
  - `X-Frame-Options: DENY` (Clickjacking protection)
  - `X-Content-Type-Options: nosniff` (MIME sniffing prevention)
  - `Referrer-Policy: strict-origin-when-cross-origin` (Safe referrers)
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (Strict HTTPS protection)
- **Content Security Policy (CSP) Policy Schema:** Set a strict CSP directive in `next.config.ts` to block unauthorized scripts, connections, or styles:
  ```
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data:;
  connect-src 'self' https://api.resend.com;
  font-src 'self';
  object-src 'none';
  ```
- **Input Sanitization:** Contact forms must sanitize strings, checking values against Zod regexes and sanitizing input buffers on servers (stripping tags, scripts, and non-printable elements) before sending payload objects to Resend.
- **Rate Limiting:** Form endpoints use client IP rate-limiting windows to prevent server spam and automated attacks.

---

## 19. Security Guidelines

For all cybersecurity writeups, labs, and configurations displayed on the site:

- **Legal Compliance:** Strictly cover ethical hacking, self-owned hardware, or authorized external labs (Hack The Box, TryHackMe).
- **Vulnerability Remediation:** Writeups must focus heavily on secure coding mitigation strategies, showing _how_ a developer fixes code flaws rather than just _how_ they are exploited.
- **Defense-in-Depth:** Case studies must demonstrate defense-in-depth methodologies, detailing secure configurations, network isolation, and encryption patterns.

---

## 20. Engineering Workflow

The workflow enforces quality at every step:

1.  **Requirement Clarification:** Confirm specifications and design assets.
2.  **Architecture & Security Review:** Identify data flows and potential security threats.
3.  **Implementation Planning:** Formulate file changes and write them to `implementation_plan.md`.
4.  **Incremental Execution:** Develop in controlled modules.
5.  **Quality Verification:** Run automated lint, build, and type check commands.
6.  **Walkthrough Documentation:** Log changes and record walkthrough clips to `walkthrough.md`.

---

## 21. Git Workflow

- **Branch Naming:** Features must use `feature/` prefixes, bugfixes `bugfix/`, and document configurations `config/` or `docs/`.
- **Commit Quality:** Commit messages must follow Conventional Commit rules (e.g., `feat(contact): integrate resend api client`).
- **Merge Checklists:** Code must pass automated lint, formatting, and build scripts before merging.

---

## 22. Current Engineering Profile

The platform showcases the following consulting profile:

- **Positioning:** Frontend & Mobile Engineer | Application Security Specialist.
- **Languages:** HTML5, CSS3, JavaScript, TypeScript.
- **Frontend & Mobile:** React, React Native, Next.js, Tailwind CSS.
- **Security & Tooling:** OWASP Top 10, Burp Suite, Git.
- **Core Services:** Web & SaaS development, cross-platform mobile apps, and AppSec audit & hardening.

---

## 22b. Professional References

The following sources represent the official professional profile of the project owner.

### LinkedIn

https://www.linkedin.com/in/miguel-sevillano/

### GitHub

https://github.com/satoru0362

These profiles should be consulted before introducing new content, projects or professional experience.

Never fabricate achievements, certifications or technologies.

Represent the current engineering profile honestly.

---

## 23. Runtime Stack

Atlas always targets stable production releases.

Avoid bleeding-edge dependencies unless they solve a real engineering problem.

Major upgrades must include:

• Compatibility verification

• Migration plan

• Regression testing

• Documentation updates

Production stability has priority over using the newest version.

Dependencies should be intentionally upgraded, never automatically.

---

## 23b. Dependency Management

Always use stable versions.

Avoid experimental releases unless strictly necessary.

Dependencies must be updated intentionally after testing.

Major upgrades require compatibility verification before adoption.

---

## 24. Services & Delivery Workflow

The platform's commercial offering is structured around three services and a four-phase delivery process.

### Services

1.  **Web & SaaS Development:** Production-grade React, Next.js and TypeScript applications with Tailwind CSS design systems.
2.  **Cross-Platform Mobile Apps:** React Native & Expo applications with biometric authentication and encrypted on-device storage.
3.  **AppSec Audit & Hardening:** OWASP Top 10 assessments, Burp Suite dynamic testing, and remediation of XSS, CSRF and SQLi.

### Delivery Workflow

1.  **Discovery & Threat Modeling:** Business goals, attack surface and threat model defined before implementation.
2.  **Agile Development:** Iterative delivery in React, Next.js or React Native with secure coding from the first commit.
3.  **Security Verification:** Burp Suite traffic inspection, access control and session validation against OWASP Top 10.
4.  **Deployment & Handoff:** Hardened configuration, technical documentation, knowledge transfer and post-launch support.

---

## 25. Future Project Rules

All future engineering modifications, file creations, refactor sequences, and library additions must strictly obey these guidelines:

- **Never deviate from the visual guidelines:** Every card, button, transition, shadow, and color value must match the dark emerald visual identity defined in Section 5.
- **No placeholders allowed:** Use valid text, realistic statistics, structured descriptions, and real assets. Avoid lorem ipsum or broken image mockups.
- **Strict QA validation:** Do not commit features that fail Next.js compilation, contain unhandled type definitions, or violate accessibility policies.
- **Strict Security verification:** Do not introduce unvalidated parameters, expose system environment credentials, or write insecure code interfaces.
- **Audit documentation:** Maintain the documentation structure by updating `Atlas.md`, `task.md`, and `implementation_plan.md` to map changes clearly.

---

## 26. AI Development Instructions

Every AI assistant working on Atlas must follow these rules.

Before implementing any feature

1. Read this document completely.

2. Understand the project before coding.

3. Never redesign approved interfaces.

4. Never create duplicate components.

5. Extend existing components whenever possible.

6. Respect the Design System.

7. Respect the Information Architecture.

8. Prefer maintainability over complexity.

9. Never fake technical expertise.

10. Ask questions instead of making assumptions.

Before completing any task

Run an internal review for

• Code Quality

• Accessibility

• Responsive Design

• Performance

• Security

• SEO

• Component Reusability

Only after passing every review should the task be considered complete.

---

## 27. Definition of Done

A feature is only considered complete when all of the following conditions are met.

### Development

- ✓ Clean Architecture
- ✓ Reusable Components
- ✓ No duplicated logic
- ✓ Strict TypeScript

### Quality

- ✓ ESLint passes
- ✓ TypeScript passes
- ✓ Build passes
- ✓ Responsive
- ✓ Accessibility verified
- ✓ Loading states implemented
- ✓ Error states implemented

### Security

- ✓ Inputs validated
- ✓ No secrets exposed
- ✓ Security review completed

### Documentation

- ✓ ATLAS.md updated if required
- ✓ README updated if necessary
- ✓ Changelog updated

### User Experience

- ✓ Pixel-perfect implementation
- ✓ Consistent with Design System
- ✓ Smooth animations
- ✓ Excellent performance

---

## 28. Product Evolution

Atlas is intended to evolve continuously.

The platform grows together with its owner.

Every completed project should improve Atlas.

Every certification should improve Atlas.

Every new technology should be reflected honestly.

Every engineering lesson should become documentation.

Atlas is a living engineering platform.

Never consider the platform finished.

---

## 29. Decision Framework

When making engineering decisions, always prioritize the following order.

1. Simplicity

2. Maintainability

3. Accessibility

4. Security

5. Performance

6. Scalability

7. Developer Experience

8. Visual Polish

Never sacrifice maintainability for visual effects.

Never sacrifice security for convenience.

Always prefer clarity over cleverness.

Every decision should be explainable.
