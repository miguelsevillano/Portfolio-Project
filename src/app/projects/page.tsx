import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectGrid } from "@/components/projects/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies and professional projects by Miguel Sevillano. React, TypeScript, Node.js, and security-focused applications.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Engineering Case Studies"
        title="Projects"
        description="A curated selection of engineering projects showcasing full-stack development, security practices, and technical problem-solving."
      />
      <ProjectGrid />
    </>
  );
}
