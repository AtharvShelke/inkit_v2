import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getSiteConfig } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";

export const metadata: Metadata = {
  title: "Careers at INK IT Solutions",
  description:
    "Explore SAP, Oracle, BTP, CX, SuccessFactors, and PeopleSoft careers across Australia, Malaysia, India, UAE, KSA, and the USA.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/careers",
  },
};

export default function CareersPage() {
  const config = getSiteConfig();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>CAREERS · GLOBAL WORKFORCE</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={4}
            text="A Workplace Built on Ownership, Craft, and Global Scale."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#BFD1E6]">
            Join 300+ consultants across Australia, Malaysia, India, UAE, KSA, and the US delivering mission-critical SAP and Oracle transformations.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={config.careersPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-6 py-3 text-xs font-medium text-[#05070B] shadow-[0_10px_30px_-8px_rgba(245,247,250,0.42)] transition hover:bg-white"
            >
              Open INK IT Careers Portal
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <MagneticButton variant="outlined" href="/gcc" cursorLabel="EXPLORE">
              Explore Young Talent Program
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
