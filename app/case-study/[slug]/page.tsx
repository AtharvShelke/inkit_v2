import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { ImageReveal } from "@/components/ui/MotionPrimitives";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: `${cs.client} — ${cs.title}`,
    description: cs.overview.slice(0, 160),
    alternates: {
      canonical: `https://www.inkitsolutions.com.au/case-study/${cs.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const related = getCaseStudies()
    .filter((item) => item.slug !== cs.slug)
    .slice(0, 3);

  return (
    <main className="relative z-10">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/case-study"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8EA7C4] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Case Studies
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MonoLabel>{cs.category}</MonoLabel>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA7C4]">
              {cs.industry} · {cs.region}
            </span>
          </div>

          <KineticText
            as="h1"
            mode="word"
            immediate
            text={`${cs.client}: ${cs.title}`}
            className="mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#C6D8EC]">
            {cs.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              cursorLabel="TALK"
              href={`/enquiry?caseStudy=${encodeURIComponent(cs.slug)}`}
            >
              Discuss a Similar Transformation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
            {cs.remotePdfUrl && (
              <a
                href={cs.remotePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-outlined-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#EBF3FC]"
              >
                Original Case Study PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width Hero Image */}
      <section className="mx-auto max-w-[1380px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="titanium-surface relative h-[260px] w-full overflow-hidden rounded-2xl sm:h-[420px]">
          <ImageReveal
            src={cs.mainImage}
            alt={cs.title}
            fill
            priority
            sizes="(max-width: 1380px) 100vw, 1380px"
            containerClassName="h-full w-full"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030508]/65 via-transparent to-transparent" />
        </div>
      </section>

      {/* Challenge & Solution Narrative — Warm Architectural Canvas */}
      <section className="light-canvas arch-grid-light border-t border-[#0B1220]/10 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="editorial-card-light rounded-3xl p-7 sm:p-10">
            <MonoLabel tone="light">CHALLENGES</MonoLabel>
            <h2 className="mt-3 text-2xl font-light text-[#0B1220]">
              Operational &amp; Technical Bottlenecks
            </h2>
            <ul className="mt-6 space-y-3.5">
              {cs.challenges.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="editorial-card-light rounded-3xl border-[#00A397]/25 p-7 sm:p-10">
            <MonoLabel tone="light">SOLUTION ARCHITECTURE</MonoLabel>
            <h2 className="mt-3 text-2xl font-light text-[#0B1220]">
              How INK IT Engineered the Solution
            </h2>
            <ul className="mt-6 space-y-3.5">
              {cs.solution.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#1E293B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00A397]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modules Deployed Architecture Diagram */}
      {cs.modulesDeployed.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
              <Cpu className="h-4 w-4" />
              <span>Modules & Capabilities Deployed</span>
            </div>
            <div className="titanium-surface arch-grid mt-6 grid gap-3 rounded-2xl p-6 sm:grid-cols-2 lg:grid-cols-4">
              {cs.modulesDeployed.map((mod, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#050810]/65 px-4 py-3.5"
                >
                  <span className="font-mono text-[11px] text-sky-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-white">
                    {mod.replace(/^\d+\.\s*/, "")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Verified Outcomes */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>VERIFIED OUTCOMES</MonoLabel>
          <h2 className="mt-3 text-3xl font-light text-white">
            Measurable Business Impact
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {cs.outcomes.map((out, i) => (
              <div
                key={i}
                className="titanium-surface flex items-start gap-4 rounded-2xl border-teal-400/25 p-6"
              >
                <span className="font-mono text-xs text-teal-300">
                  0{i + 1}
                </span>
                <p className="text-sm leading-relaxed text-[#DFECF9]">{out}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies + CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>MORE CLIENT TRANSFORMATIONS</MonoLabel>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/case-study/${item.slug}`}
                className="titanium-surface-interactive rounded-2xl p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A94B5]">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-normal text-white">
                  {item.client}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#9CB2CE]">
                  {item.overview}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-light text-white">
                Start your enterprise transformation
              </h2>
              <p className="mt-1 text-sm text-[#95ADC9]">
                Reference {cs.client} in your project brief for a tailored architecture session.
              </p>
            </div>
            <MagneticButton
              variant="primary"
              cursorLabel="TALK"
              href={`/enquiry?caseStudy=${encodeURIComponent(cs.slug)}`}
            >
              Start a Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
