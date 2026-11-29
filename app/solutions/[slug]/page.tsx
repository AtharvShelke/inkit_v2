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

      <section className="light-canvas arch-grid-light border-t border-[#0B1220]/10 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-2xl border border-[#0B1220]/10 bg-white p-6">
              <MonoLabel tone="light">THE CHALLENGE IT SOLVES</MonoLabel>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {pkg.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-[#00A397]/25 bg-white p-6">
              <MonoLabel tone="light">PACKAGED SOLUTION ARCHITECTURE</MonoLabel>
              <p className="mt-3 text-base leading-relaxed text-[#0B1220]">
                {pkg.solution}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 border-t border-[#0B1220]/10 pt-6 sm:grid-cols-4">
              {pkg.metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-2xl font-light text-[#0B1220] tabular-nums">{m.value}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#0B1220]/15 bg-[#060B15] p-7 text-white shadow-[0_28px_60px_-28px_rgba(11,18,32,0.4)] lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <MonoLabel>EXECUTION PIPELINE</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4]">
                {pkg.timeline}
              </span>
            </div>
            <div className="mt-6 space-y-3.5">
              {pkg.workflowStages.map((stage, idx) => (
                <div
                  key={stage}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00A397]/20 font-mono text-[10px] text-[#5EEAD4]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-white">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
