import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCaseStudies } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { ImageReveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Enterprise Case Studies & Outcomes",
  description:
    "Explore verified SAP SuccessFactors, PeopleSoft, Field Service Management, Sales Cloud, and BTP transformation case studies delivered by INK IT Solutions.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/case-study",
  },
};

export default function CaseStudiesIndexPage() {
  const studies = getCaseStudies();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>VERIFIED CLIENT STORIES · {studies.length} CASE STUDIES</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={2}
            text="Real Transformations. Verified Outcomes."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#BED1E6] sm:text-lg">
            From Australian universities and transport leaders to 26-entity global conglomerates, inspect how our teams deliver measurable operational improvements.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3 lg:px-12">
          {studies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-study/${cs.slug}`}
              data-cursor="VIEW"
              className="titanium-surface-interactive group flex flex-col justify-between overflow-hidden rounded-2xl hover:-translate-y-1"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden border-b border-white/10">
                  <ImageReveal
                    src={cs.thumbnailImage}
                    alt={cs.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    containerClassName="h-full w-full"
                    className="object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A12]/90 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#04070D]/80 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                    {cs.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A94B5]">
                    {cs.industry} · {cs.region}
                  </p>
                  <h2 className="mt-2 text-xl font-normal text-white transition-colors group-hover:text-sky-200">
                    {cs.client}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9BB2CD]">
                    {cs.overview}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-sky-300">
                <span>Read Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-16 flex max-w-[1380px] flex-col items-start justify-between gap-6 border-t border-white/10 px-5 pt-12 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <h2 className="text-2xl font-light text-white">
              Want similar outcomes for your landscape?
            </h2>
            <p className="mt-1 text-sm text-[#95ADC9]">
              Share your systems and timeline to schedule an architecture briefing.
            </p>
          </div>
          <MagneticButton variant="primary" href="/enquiry" cursorLabel="TALK">
            Start a Conversation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}
