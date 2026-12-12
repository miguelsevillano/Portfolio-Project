import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LabsGrid } from "@/components/labs/labs-grid";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Cybersecurity learning hub — Hack The Box, TryHackMe, OSINT, Web Security, Writeups, and Secure Coding resources.",
};

export default function LabsPage() {
  return (
    <>
      <PageHeader
        label="Cybersecurity Learning Hub"
        title="Labs"
        description="A structured approach to cybersecurity learning through hands-on labs, writeups, and research. Learning by doing."
      />
      <LabsGrid />
    </>
  );
}
