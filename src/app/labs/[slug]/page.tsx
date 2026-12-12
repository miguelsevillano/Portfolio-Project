import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { labs } from "@/constants/labs";
import { LabDetail } from "@/components/labs/lab-detail";

interface LabPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return labs.map((lab) => ({
    slug: lab.slug,
  }));
}

export async function generateMetadata({
  params,
}: LabPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) return {};

  return {
    title: lab.title,
    description: lab.description,
  };
}

export default async function LabPage({ params }: LabPageProps) {
  const { slug } = await params;
  const lab = labs.find((l) => l.slug === slug);
  if (!lab) notFound();

  return <LabDetail lab={lab} />;
}
