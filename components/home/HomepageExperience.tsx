"use client";

import { IntroLoader } from "@/components/home/IntroLoader";
import { SectionScrollController } from "@/components/home/SectionScrollController";
import { HeroSection } from "@/components/home/HeroSection";
import { CredibilitySection } from "@/components/home/CredibilitySection";
import { EcosystemExplorer } from "@/components/home/EcosystemExplorer";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { PackagedSolutionsSection } from "@/components/home/PackagedSolutionsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ClientVoicesSection } from "@/components/home/ClientVoicesSection";
import { MethodologySection } from "@/components/home/MethodologySection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function HomepageExperience() {
  return (
    <main className="relative z-10">
      <IntroLoader />
      <SectionScrollController />
      <HeroSection />
      <CredibilitySection />
      <EcosystemExplorer />
      <ServicesPreviewSection />
      <PackagedSolutionsSection />
      <CaseStudiesSection />
      <ClientVoicesSection />
      <MethodologySection />
      <InsightsSection />
      <FinalCtaSection />
    </main>
  );
}
