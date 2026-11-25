import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  getCaseStudies,
  getPackagedSolutions,
  getServiceBySlug,
  getServices,
  getServicesByCategory,
  getTestimonials,
} from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { FadeUpReveal, ScrollLineDraw } from "@/components/ui/MotionPrimitives";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { ServiceLinearDemo } from "@/components/services/ServiceLinearDemo";

type Props = {
  params: Promise<{ slug: string }>;
};

function isScrapedNavNoise(line: string, serviceName: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;
  if (/INKIT SOLUTIONS\s*0%/i.test(trimmed)) return true;
  if (/Our offerings\s+Media\s+Our story/i.test(trimmed)) return true;
  if (trimmed.toLowerCase() === "services") return true;
  if (trimmed.toLowerCase() === serviceName.toLowerCase()) return true;
  if (trimmed.length < 40 && trimmed === trimmed.toUpperCase() && trimmed.includes("SAP")) {
    return true;
  }
  return false;
}

export async function generateStaticParams() {
  const baseSlugs = getServices().map((s) => ({ slug: s.slug }));
  const aliases = [
    { slug: "integrated-business-planning" },
    { slug: "business-data-cloud" },
    { slug: "hr-imprint" },
  ];
  return [...baseSlugs, ...aliases];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.seoTitle} · ${service.category}`,
    description: service.seoDescription,
    alternates: {
      canonical: `https://www.inkitsolutions.com.au/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} | INK IT Solutions`,
      description: service.seoDescription,
    },
  };
}

function ServiceDetailFallback() {
  return (
    <main className="relative z-10 min-h-screen pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="h-4 w-48 animate-pulse rounded-full bg-white/[0.06]" />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <div className="h-7 w-64 animate-pulse rounded-full bg-white/[0.05]" />
            <div className="h-14 w-4/5 animate-pulse rounded-2xl bg-white/[0.06]" />
            <div className="h-5 w-2/3 animate-pulse rounded-xl bg-white/[0.04]" />
          </div>
          <div className="h-80 animate-pulse rounded-[22px] border border-white/[0.08] bg-white/[0.03] lg:col-span-5" />
        </div>
      </div>
    </main>
  );
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const cleanSections = service.sections
    .map((sec) => ({
      ...sec,
      items: sec.items.filter((item) => !isScrapedNavNoise(item, service.name)),
    }))
    .filter(
      (sec) =>
        sec.items.length > 0 &&
        !(sec.heading.toLowerCase() === "overview" && sec.items.length === 0)
    );

  const allCases = getCaseStudies();
  const relatedCases = allCases.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );
  const relatedPackages = getPackagedSolutions().filter(
    (p) => p.relatedServiceSlug === service.slug
  );
  const peerServices = getServicesByCategory(service.category)
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4);
  const matchingTestimonials = getTestimonials().filter((t) =>
    t.solutionArea
      .toLowerCase()
      .includes(service.name.toLowerCase().split(" ")[1] || "")
  );

  const hasProof =
    relatedPackages.length > 0 ||
    relatedCases.length > 0 ||
    matchingTestimonials.length > 0;

  const sectionAnchors = [
    ...(cleanSections.length > 0
      ? [{ id: "architecture", label: "Architecture" }]
      : []),
    ...(hasProof ? [{ id: "proof", label: "Outcomes" }] : []),
    ...(service.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
    ...(peerServices.length > 0 ? [{ id: "ecosystem", label: "Ecosystem" }] : []),
  ];

  const wordCount = service.name.trim().split(/\s+/).length;
  const gradientFromWord = wordCount > 2 ? wordCount - 1 : undefined;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: "INK IT Solutions",
      url: "https://www.inkitsolutions.com.au",
    },
    serviceType: service.category,
    url: `https://www.inkitsolutions.com.au/services/${service.slug}`,
  };

  return (
    <main className="relative z-10 overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero Split — Left Editorial Lockup + Right Live ServiceLinearDemo */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_60%_at_24%_38%,rgba(3,5,8,0.62),transparent_74%),radial-gradient(ellipse_55%_45%_at_80%_25%,rgba(56,189,248,0.08),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Linear-style Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D97B6]"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[#96AECB] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
            <span className="text-[#7D97B6]">{service.category}</span>
            <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
            <span className="max-w-[240px] truncate text-sky-300/90 sm:max-w-none">
              {service.name}
            </span>
          </nav>

          {/* 2-Column Hero Split */}
          <div className="mt-8 flex flex-col justify-between gap-10 lg:flex-row lg:items-center lg:gap-12">
            {/* Left Editorial Zone */}
            <div className="max-w-[650px] xl:max-w-[700px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl">
                  <MonoLabel>{service.category}</MonoLabel>
                  <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200">
                    {service.vendor}
                  </span>
                </span>

                {service.capabilities.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9EB5D0]">
                    <Layers className="h-3 w-3 text-sky-400/80" />
                    {service.capabilities.length} Core Capabilities
                  </span>
                )}
              </div>

              <KineticText
                as="h1"
                mode="word"
                immediate
                gradientFromWord={gradientFromWord}
                text={service.name}
                className="mt-6 text-[clamp(2.25rem,4.4vw,3.95rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
              />

              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#C6D8EC] sm:text-lg">
                {service.shortSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  variant="primary"
                  cursorLabel="TALK"
                  href={`/enquiry?service=${encodeURIComponent(service.slug)}`}
                >
                  Start a {service.name} Conversation
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton
                  variant="outlined"
                  href="/case-study"
                  cursorLabel="VIEW"
                >
                  View Client Outcomes
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive Service Demo Model */}
            <div className="w-full max-w-[540px] shrink-0 lg:w-[460px] xl:w-[520px]">
              <ServiceLinearDemo
                serviceName={service.name}
                slug={service.slug}
                category={service.category}
                vendor={service.vendor}
                capabilities={service.capabilities}
              />
            </div>
          </div>

          {/* Section Jump Rail */}
          {sectionAnchors.length > 1 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-6">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6C809A]">
                On this page
              </span>
              {sectionAnchors.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9EB5D0] transition-all duration-200 hover:border-sky-400/35 hover:bg-sky-400/[0.08] hover:text-white"
                >
                  <span className="text-[9.5px] text-[#6C809A]">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 01 · Detailed Architecture & Challenges */}
      {cleanSections.length > 0 && (
        <section id="architecture" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <ScrollLineDraw className="mb-14" />

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <MonoLabel>01 · SOLUTION ARCHITECTURE & CHALLENGES</MonoLabel>
                <h2 className="mt-3 text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                  Scope, technical depth & delivery approach
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7892B0]">
                {cleanSections.length} Architecture Modules
              </span>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {cleanSections.map((sec, idx) => {
                const isLastOdd =
                  cleanSections.length % 2 === 1 &&
                  idx === cleanSections.length - 1;

                return (
                  <FadeUpReveal
                    key={`${sec.heading}-${idx}`}
                    delay={Math.min(idx * 0.05, 0.2)}
                    className={isLastOdd ? "lg:col-span-2" : ""}
                  >
                    <article className="titanium-surface group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/35 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-sky-400/85">
                          MODULE {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors group-hover:bg-sky-400/80" />
                      </div>

                      <h3 className="mt-3 text-xl font-normal tracking-[-0.015em] text-white">
                        {sec.heading}
                      </h3>

                      <div
                        className={`mt-4 space-y-3 ${
                          isLastOdd
                            ? "lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-3 lg:space-y-0"
                            : ""
                        }`}
                      >
                        {sec.items.map((line, j) => {
                          const isBoldTitle =
                            line.startsWith("**") && line.endsWith("**");
                          const cleanLine = line.replace(/\*\*/g, "");
                          return isBoldTitle ? (
                            <h4
                              key={j}
                              className="flex items-center gap-2.5 pt-2 text-sm font-medium text-sky-200"
                            >
                              <span
                                aria-hidden="true"
                                className="h-3 w-0.5 rounded-full bg-sky-400/80"
                              />
                              <span>{cleanLine}</span>
                            </h4>
                          ) : (
                            <p
                              key={j}
                              className="text-sm leading-[1.7] text-[#B2C7DF]"
                            >
                              {cleanLine}
                            </p>
                          );
                        })}
                      </div>
                    </article>
                  </FadeUpReveal>
                );
              })}
            </div>

            {/* Mid-page Architect CTA Banner */}
            <div className="titanium-surface relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border-sky-400/25 p-7 sm:flex-row sm:items-center sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_90%_20%,rgba(56,189,248,0.12),transparent_65%)]"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>SPEAK WITH AN ARCHITECT</span>
                </div>
                <h3 className="mt-2 text-2xl font-light tracking-[-0.02em] text-white">
                  Planning a {service.name} initiative?
                </h3>
                <p className="mt-1 text-sm text-[#A5BBD4]">
                  Align scope, timeline, and clean-core architecture with our SAP & enterprise leads.
                </p>
              </div>
              <div className="relative z-10 shrink-0">
                <MagneticButton
                  variant="primary"
                  cursorLabel="TALK"
                  href={`/enquiry?service=${encodeURIComponent(service.slug)}`}
                >
                  Request Scope & Roadmap
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 · Related Packaged Solutions, Case Studies & Testimonials */}
      {hasProof && (
        <section id="proof" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] space-y-16 px-5 sm:px-8 lg:px-12">
            <ScrollLineDraw />

            {relatedPackages.length > 0 && (
              <div>
                <MonoLabel>02 · PACKAGED ACCELERATORS</MonoLabel>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {relatedPackages.map((pkg) => (
                    <Link
                      key={pkg.slug}
                      href={`/solutions/${pkg.slug}`}
                      data-cursor="OPEN"
                      className="titanium-surface-interactive group flex flex-col justify-between rounded-2xl border-teal-400/25 p-6 sm:p-7 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-teal-200">
                            {pkg.badge} · {pkg.timeline}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-teal-300/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-200" />
                        </div>
                        <h3 className="mt-4 text-2xl font-light tracking-[-0.015em] text-white transition-colors group-hover:text-teal-100">
                          {pkg.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A9BED6]">
                          {pkg.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedCases.length > 0 && (
              <div>
                <MonoLabel>RELATED CASE STUDIES</MonoLabel>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {relatedCases.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/case-study/${cs.slug}`}
                      data-cursor="READ"
                      className="titanium-surface-interactive group flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#849FBE]">
                          <span>
                            {cs.industry} · {cs.region}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#7D97B6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                        </div>
                        <h3 className="mt-3 text-xl font-normal tracking-[-0.01em] text-white transition-colors group-hover:text-sky-200">
                          {cs.client} — {cs.title}
                        </h3>
                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#9CB2CE]">
                          {cs.overview}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {matchingTestimonials.length > 0 && (
              <div>
                <MonoLabel>CLIENT VOICE</MonoLabel>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {matchingTestimonials.map((t) => (
                    <blockquote
                      key={t.client}
                      className="titanium-surface relative flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                    >
                      <div>
                        <span
                          aria-hidden="true"
                          className="font-serif text-4xl leading-none text-sky-400/35"
                        >
                          “
                        </span>
                        <p className="mt-1 text-lg font-light tracking-[-0.01em] text-white">
                          {t.headline}
                        </p>
                        <p className="mt-3 text-sm leading-[1.75] text-[#AFC4DC]">
                          {t.quote}
                        </p>
                      </div>
                      <footer className="mt-5 border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
                        {t.client} · {t.role}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 04 · Interactive FAQs */}
      {service.faqs.length > 0 && (
        <section id="faq" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <ScrollLineDraw className="mb-14" />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <MonoLabel>FREQUENTLY ASKED QUESTIONS</MonoLabel>
                <h2 className="mt-3 text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                  Key answers for delivery & architecture teams.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9AB1CC]">
                  Verified guidance on {service.name} implementation, licensing, and clean-core integration.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ServiceFaqAccordion faqs={service.faqs} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 05 · Connected Ecosystem Solutions + Grounded Closing CTA */}
      <section id="ecosystem" className="scroll-mt-24 py-16 pb-24 sm:py-20 sm:pb-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <ScrollLineDraw className="mb-14" />

          {peerServices.length > 0 && (
            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <MonoLabel>
                    CONNECTED {service.category.toUpperCase()} SOLUTIONS
                  </MonoLabel>
                  <h2 className="mt-3 text-2xl font-light tracking-[-0.02em] text-white">
                    Explore adjacent capabilities
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8EA7C4] transition-colors hover:text-sky-300"
                >
                  View all 32 services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {peerServices.map((peer) => (
                  <Link
                    key={peer.slug}
                    href={`/services/${peer.slug}`}
                    data-cursor="OPEN"
                    className="titanium-surface-interactive group flex flex-col justify-between rounded-xl p-5 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#7490B0]">
                        <span>{peer.vendor}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#7490B0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                      </div>
                      <p className="mt-2.5 text-base font-normal text-white transition-colors group-hover:text-sky-200">
                        {peer.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Grounded Closing CTA Surface */}
          <div className="titanium-surface relative mt-14 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl p-8 sm:flex-row sm:items-center sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_85%_at_15%_100%,rgba(56,189,248,0.1),transparent_65%)]"
            />
            <div className="relative z-10">
              <MonoLabel>NEXT STEP</MonoLabel>
              <h2 className="mt-2.5 text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
                Ready to deploy {service.name}?
              </h2>
              <p className="mt-1.5 text-sm text-[#9CB3CE]">
                Start a conversation with our certified SAP & enterprise delivery team.
              </p>
            </div>
            <div className="relative z-10 shrink-0">
              <MagneticButton
                variant="primary"
                cursorLabel="TALK"
                href={`/enquiry?service=${encodeURIComponent(service.slug)}`}
              >
                Start a Conversation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
