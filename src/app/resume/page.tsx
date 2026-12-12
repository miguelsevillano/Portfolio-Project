import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ResumeContent } from "@/components/resume/resume-content";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional resume of Miguel Sevillano — Frontend Engineer with a focus on security, React, TypeScript, and cybersecurity.",
};

export default function ResumePage() {
  return (
    <>
      <PageHeader
        label="Professional Profile"
        title="Resume"
        description="Frontend Engineer with a strong focus on security, performance, and scalable architecture. Actively studying cybersecurity and ethical hacking."
      />
      <ResumeContent />
    </>
  );
}
