import { Hero } from "@/components/home/hero";
import { FeaturePillars } from "@/components/home/feature-pillars";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { CurrentLearning } from "@/components/home/current-learning";
import { TechOverview } from "@/components/home/tech-overview";
import { EngineeringRoadmap } from "@/components/home/engineering-roadmap";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturePillars />
      <FeaturedProjects />
      <CurrentLearning />
      <TechOverview />
      <EngineeringRoadmap />
    </>
  );
}
