import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getPackagedSolutionBySlug,
  getPackagedSolutions,
  getServiceBySlug,
} from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getPackagedSolutions().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackagedSolutionBySlug(slug);
  if (!pkg) return { title: "Solution Not Found" };
  return {
    title: `${pkg.name} — ${pkg.badge}`,
    description: pkg.tagline,
    alternates: {
      canonical: `https://www.inkitsolutions.com.au/solutions/${pkg.slug}`,
    },
  };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = getPackagedSolutionBySlug(slug);
  if (!pkg) notFound();

  const relatedService = getServiceBySlug(pkg.relatedServiceSlug);

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8EA7C4] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Packaged Solutions
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MonoLabel>{pkg.badge}</MonoLabel>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
              {pkg.timeline}
            </span>
          </div>

          <KineticText
            as="h1"
            mode="word"
            immediate
            text={pkg.name}
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.35rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#C6D8EC]">
            {pkg.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              cursorLabel="DEMO"
              href={`/enquiry?solution=${encodeURIComponent(pkg.slug)}`}
            >
              Request {pkg.name} Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
            {relatedService && (
              <MagneticButton
                variant="outlined"
                cursorLabel="OPEN"
                href={`/services/${relatedService.slug}`}
              >
                Core Service: {relatedService.name}
              </MagneticButton>
            )}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <MonoLabel>THE CHALLENGE IT SOLVES</MonoLabel>
              <p className="mt-4 text-base leading-relaxed text-[#B8CCE1]">
                {pkg.problem}
              </p>
            </div>
            <div>
              <MonoLabel>PACKAGED SOLUTION</MonoLabel>
              <p className="mt-4 text-base leading-relaxed text-[#E0ECFA]">
                {pkg.solution}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-4">
              {pkg.metrics.map((m) => (
                <div key={m.label}>
                  <p className="headline-gradient-soft text-2xl font-light">{m.value}</p>
                  <p className="mt-1 text-xs text-[#94ADC8]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="titanium-surface arch-grid rounded-2xl p-7 lg:col-span-6">
            <MonoLabel>EXECUTION WORKFLOW</MonoLabel>
            <div className="mt-6 space-y-3.5">
              {pkg.workflowStages.map((stage, idx) => (
                <div
                  key={stage}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#04070D]/60 px-4 py-3.5"
                >
                  <span className="font-mono text-xs text-sky-300">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-white">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
