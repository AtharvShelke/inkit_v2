import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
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
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";

type Props = {
  params: Promise<{ slug: string }>;
};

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

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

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
    t.solutionArea.toLowerCase().includes(service.name.toLowerCase().split(" ")[1] || "")
  );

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
    <main className="relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Top Service Hero + Top CTA */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8EA7C4] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MonoLabel>{service.category}</MonoLabel>
            <span className="rounded-full border border-sky-400/35 bg-sky-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200">
              {service.vendor}
            </span>
          </div>

          <KineticText
            as="h1"
            mode="word"
            immediate
            text={service.name}
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.35rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#C6D8EC]">
            {service.overview[0] || service.shortSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              cursorLabel="TALK"
              href={`/enquiry?service=${encodeURIComponent(service.slug)}`}
            >
              Start a {service.name} Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton variant="outlined" href="/case-study" cursorLabel="VIEW">
              View Client Outcomes
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Offering Explained + Core Capabilities */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <ScrollLineDraw className="mb-14" />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <MonoLabel>OFFERING OVERVIEW</MonoLabel>
              {service.overview.map((para, i) => (
                <p key={i} className="text-base leading-[1.75] text-[#C4D6EA]">
                  {para}
                </p>
              ))}
            </div>

            <div className="titanium-surface rounded-2xl p-7 lg:col-span-5">
              <MonoLabel>VERIFIED CAPABILITIES</MonoLabel>
              <ul className="mt-5 space-y-3.5">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 text-sm text-[#E0ECFA]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#849FBE]">
                  Engagement Model
                </p>
                <p className="mt-1.5 text-sm text-[#B8CCE1]">
                  Advisory · Implementation · Clean-Core BTP Extensions · 24/7 Global AMS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Sections extracted from live site */}
      {service.sections.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <ScrollLineDraw className="mb-14" />
            <MonoLabel>SOLUTION ARCHITECTURE & CHALLENGES</MonoLabel>
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {service.sections.map((sec, idx) => (
                <div
                  key={`${sec.heading}-${idx}`}
                  className="titanium-surface rounded-2xl p-7"
                >
                  <h2 className="text-xl font-normal tracking-tight text-white">
                    {sec.heading}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {sec.items.map((line, j) => {
                      const isBoldTitle =
                        line.startsWith("**") && line.endsWith("**");
                      const cleanLine = line.replace(/\*\*/g, "");
                      return isBoldTitle ? (
                        <h3
                          key={j}
                          className="pt-2 text-sm font-medium text-sky-300"
                        >
                          {cleanLine}
                        </h3>
                      ) : (
                        <p
                          key={j}
                          className="text-sm leading-relaxed text-[#B2C7DF]"
                        >
                          {cleanLine}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Mid-page CTA */}
            <div className="titanium-surface mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border-sky-400/25 p-7 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-sky-300">
                  SPEAK WITH AN ARCHITECT
                </p>
                <h3 className="mt-1.5 text-2xl font-light text-white">
                  Planning a {service.name} initiative?
                </h3>
              </div>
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
        </section>
      )}

      {/* Related Packaged Solutions, Case Studies & Testimonials */}
      {(relatedPackages.length > 0 ||
        relatedCases.length > 0 ||
        matchingTestimonials.length > 0) && (
        <section className="py-20">
          <div className="mx-auto max-w-[1380px] space-y-14 px-5 sm:px-8 lg:px-12">
            {relatedPackages.length > 0 && (
              <div>
                <MonoLabel>PACKAGED ACCELERATORS</MonoLabel>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {relatedPackages.map((pkg) => (
                    <Link
                      key={pkg.slug}
                      href={`/solutions/${pkg.slug}`}
                      className="titanium-surface-interactive rounded-2xl border-teal-400/25 p-6"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-300">
                        {pkg.badge} · {pkg.timeline}
                      </span>
                      <h3 className="mt-2 text-2xl font-light text-white">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#A9BED6]">{pkg.tagline}</p>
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
                      className="titanium-surface-interactive group rounded-2xl p-6"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#849FBE]">
                        <span>{cs.industry}</span>
                        <span>{cs.region}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-normal text-white group-hover:text-sky-200">
                        {cs.client} — {cs.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#9CB2CE]">
                        {cs.overview}
                      </p>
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
                      className="titanium-surface rounded-2xl p-6"
                    >
                      <p className="text-lg font-light text-white">“{t.headline}”</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#AFC4DC]">
                        {t.quote}
                      </p>
                      <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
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

      {/* FAQs (only rendered when verified FAQs exist on live site) */}
      {service.faqs.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <MonoLabel>FREQUENTLY ASKED QUESTIONS</MonoLabel>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {service.faqs.map((faq, i) => (
                <div key={i} className="py-6">
                  <h3 className="text-lg font-normal text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#B2C7DF]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Peer Solutions + Bottom CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>CONNECTED {service.category.toUpperCase()} SOLUTIONS</MonoLabel>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {peerServices.map((peer) => (
              <Link
                key={peer.slug}
                href={`/services/${peer.slug}`}
                className="titanium-surface-interactive rounded-xl p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7490B0]">
                  {peer.vendor}
                </p>
                <p className="mt-2 text-base font-normal text-white">
                  {peer.name}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-light text-white sm:text-3xl">
                Ready to deploy {service.name}?
              </h2>
              <p className="mt-1 text-sm text-[#96AEC9]">
                Start a conversation with our certified SAP & enterprise delivery team.
              </p>
            </div>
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
      </section>
    </main>
  );
}
