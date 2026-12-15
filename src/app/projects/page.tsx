import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectGrid } from "@/components/projects/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies by Miguel Sevillano — hardened web (React, Next.js, TypeScript), React Native mobile apps, and OWASP Top 10 security work.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Case Studies"
        title="Projects"
        description="A curated selection of client-ready projects showcasing secure web and mobile delivery, OWASP Top 10 mitigation, and measurable business impact."
      />
      <ProjectGrid />
    </>
  );
}
