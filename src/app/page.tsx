import { Hero } from "@/components/home/hero";
import { FeaturePillars } from "@/components/home/feature-pillars";
import { ServicesSection } from "@/components/home/services-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { TechOverview } from "@/components/home/tech-overview";
import { DeliveryWorkflow } from "@/components/home/delivery-workflow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturePillars />
      <ServicesSection />
      <FeaturedProjects />
      <TechOverview />
      <DeliveryWorkflow />
    </>
  );
}
