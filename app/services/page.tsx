import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import {
  CATEGORY_DESCRIPTIONS,
  ECOSYSTEM_CATEGORIES,
  getServices,
} from "@/lib/cms";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import {
  ServicesCatalog,
  type ServiceCardItem,
} from "@/components/services/ServicesCatalog";
import {
  HeroScrollCue,
  ServicesScrollProgress,
} from "@/components/services/ServicesScrollIndicator";

export const metadata: Metadata = {
  title: "SAP & Enterprise Services",
  description:
    "Explore INK IT Solutions' 32 SAP, Oracle, BTP, Business AI, SuccessFactors, PeopleSoft, and Customer Experience services.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/services",
  },
};

const APPLE_SPECS = [
  { value: "32", label: "Enterprise capabilities" },
  { value: "5", label: "Core ecosystem pillars" },
  { value: "SAP & Oracle", label: "Certified cloud practices" },
  { value: "14 weeks", label: "Fastest packaged go-live" },
] as const;

export default function ServicesIndexPage() {
  const allServices = getServices();
  const cardServices: ServiceCardItem[] = allServices.map((svc) => ({
    slug: svc.slug,
    name: svc.name,
    shortSummary: svc.shortSummary,
    category: svc.category,
    vendor: svc.vendor,
    capabilities: svc.capabilities,
  }));

  return (
    <main className="relative z-10">
      <ServicesScrollProgress />
      {/* Apple Keynote-style Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-5 sm:pt-28 sm:pb-7">
        {/* Soft overhead studio light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,163,151,0.1)_0%,transparent_68%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#00A397]">
              Enterprise Capabilities
            </p>

            <KineticText
              as="h1"
              mode="word"
              immediate
              gradientFromWord={4}
              text="SAP, Oracle & Cloud Engineering. Built for Measurable Outcomes."
              className="font-display mt-3 text-[clamp(2.2rem,4.5vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F3F6F5]"
            />

            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.6] tracking-[-0.01em] text-[#A0AAA7] sm:text-[17px]">
              From S/4HANA Cloud and RISE with SAP to Customer Experience,
              SuccessFactors, PeopleSoft CoE, and BTP AI extensions.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton variant="primary" href="/enquiry" cursorLabel="TALK">
                Start a Conversation
              </MagneticButton>
              <MagneticButton
                variant="outlined"
                href="/solutions"
                cursorLabel="VIEW"
              >
                <span>Packaged Solutions</span>
                <ChevronRight className="h-4 w-4 opacity-75" />
              </MagneticButton>
            </div>
          </div>

          {/* Apple-style Spec Bar */}
          <div className="mx-auto mt-10 grid w-full max-w-4xl grid-cols-2 gap-y-5 border-y border-white/[0.08] py-5 sm:mt-12 sm:grid-cols-4 sm:gap-x-8 sm:py-6">
            {APPLE_SPECS.map((spec) => (
              <div key={spec.label} className="text-center">
                <p className="headline-gradient-soft text-xl font-medium tracking-[-0.025em] tabular-nums sm:text-2xl">
                  {spec.value}
                </p>
                <p className="mt-1 text-[12.5px] text-[#8A9DB3]">{spec.label}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroScrollCue targetId="services-catalog" />
      </section>

      {/* Interactive Apple Glass Catalog */}
      <div id="services-catalog" className="scroll-mt-20">
        <ServicesCatalog
          services={cardServices}
          categories={ECOSYSTEM_CATEGORIES}
          categoryDescriptions={CATEGORY_DESCRIPTIONS}
        />
      </div>
    </main>
  );
}
