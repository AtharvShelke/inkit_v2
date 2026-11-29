import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPackagedSolutions } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";

export const metadata: Metadata = {
  title: "Premium Packaged Solutions & Products",
  description:
    "Explore INK IT Solutions' certified SAP-qualified packages and BTP products: HR Imprint, E3 CX Cloud, PeopleSoft Pre-Built Tools, FSM Package, ChatINK, and SAPBlox.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/solutions",
  },
};

export default function SolutionsIndexPage() {
  const solutions = getPackagedSolutions();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.1)_0%,transparent_68%)] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>PREMIUM PACKAGED SOLUTIONS</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={3}
            text="Pre-Configured Enterprise Packages & Proprietary BTP Products."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#BED1E6] sm:text-lg">
            Reduce implementation timelines from years to weeks with fixed-scope accelerators, automated regression suites, and SAP Store-listed BTP applications.
          </p>
        </div>
      </section>

      <section className="light-canvas arch-grid-light border-t border-[#0B1220]/10 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-7 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          {solutions.map((pkg) => (
            <div
              key={pkg.slug}
              className="editorial-card-light flex flex-col justify-between rounded-3xl p-8 sm:p-10"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#00A397]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#00A397]">
                    {pkg.badge}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1976D2]">
                    {pkg.timeline}
                  </span>
                </div>
                <h2 className="mt-5 text-3xl font-light text-[#0B1220]">{pkg.name}</h2>
                <p className="mt-2 text-sm text-[#475569]">{pkg.tagline}</p>

                <div className="mt-6 border-t border-[#0B1220]/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D97706]">
                    Problem Solved
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3B4B63]">
                    {pkg.problem}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {pkg.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-xl font-light text-[#0B1220] tabular-nums">{m.value}</p>
                      <p className="text-xs text-[#64748B]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0B1220]/10 pt-6">
                <MagneticButton variant="teal" href={`/solutions/${pkg.slug}`} cursorLabel="OPEN">
                  View Architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <Link
                  href={`/enquiry?solution=${encodeURIComponent(pkg.slug)}`}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B1220] hover:text-[#00A397] hover:underline"
                >
                  Request Demo →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
