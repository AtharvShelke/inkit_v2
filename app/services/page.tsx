import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CATEGORY_DESCRIPTIONS,
  ECOSYSTEM_CATEGORIES,
  getServicesByCategory,
} from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "SAP & Enterprise Services",
  description:
    "Explore INK IT Solutions' 32 SAP, Oracle, BTP, Business AI, SuccessFactors, PeopleSoft, and Customer Experience services.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/services",
  },
};

export default function ServicesIndexPage() {
  return (
    <main className="relative z-10">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>ENTERPRISE CAPABILITIES · 32 SOLUTIONS</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={4}
            text="SAP, Oracle & Cloud Engineering Built for Measurable Outcomes."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#BED1E6] sm:text-lg">
            From S/4HANA Cloud and RISE with SAP to Customer Experience, SuccessFactors, PeopleSoft CoE, and BTP AI extensions — explore our full service portfolio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton variant="primary" href="/enquiry" cursorLabel="TALK">
              Start a Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton variant="outlined" href="/solutions" cursorLabel="VIEW">
              View Packaged Solutions
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Grouped Categories */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] space-y-20 px-5 sm:px-8 lg:px-12">
          {ECOSYSTEM_CATEGORIES.map((category, idx) => {
            const list = getServicesByCategory(category);
            return (
              <div key={category} className="space-y-8">
                <ScrollLineDraw />
                <div className="flex flex-col justify-between gap-4 pb-2 lg:flex-row lg:items-end">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
                      PILLAR 0{idx + 1}
                    </span>
                    <h2 className="mt-2 text-3xl font-light tracking-tight text-white sm:text-4xl">
                      {category}
                    </h2>
                  </div>
                  <p className="max-w-xl text-sm text-[#A4BBD4]">
                    {CATEGORY_DESCRIPTIONS[category]}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      data-cursor="OPEN"
                      className="titanium-surface-interactive group flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#7792B2]">
                          <span>{svc.vendor}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#7792B2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                        </div>
                        <h3 className="mt-3 text-xl font-normal text-white transition-colors group-hover:text-sky-200">
                          {svc.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#9BB2CD]">
                          {svc.shortSummary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                        {svc.capabilities.slice(0, 2).map((cap) => (
                          <span
                            key={cap}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#B7C9DF]"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
