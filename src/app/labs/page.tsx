import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LabsGrid } from "@/components/labs/labs-grid";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "AppSec research & methodologies — OWASP Top 10, Burp Suite, penetration testing writeups, OSINT and secure coding references.",
};

export default function LabsPage() {
  return (
    <>
      <PageHeader
        label="AppSec Research & Methodologies"
        title="Labs"
        description="Offensive security research, vulnerability writeups and hardening methodologies applied to real-world web and mobile applications."
      />
      <LabsGrid />
    </>
  );
}
