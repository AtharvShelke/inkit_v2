import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getOffices, getSiteConfig } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";

export const metadata: Metadata = {
  title: "Our Story — About INK IT Solutions",
  description:
    "Founded in Australia in 2014, INK IT Solutions is a global SAP Gold Partner, SAP PCOE Partner, Oracle Partner, and ISO/IEC 27001:2022 certified consultancy.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/about-us",
  },
};

export default function AboutUsPage() {
  const config = getSiteConfig();
  const offices = getOffices();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.11)_0%,transparent_68%)] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>OUR STORY · 2014–2026</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={3}
            text="Built in Australia. Engineered for Global Enterprise Scale."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.35rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#C6D8EC]">
            INK IT Solutions started in Australia in 2014 with a shared vision: to create a human-first consultancy that maximises client performance across SAP, Oracle, Customer Experience, and Human Experience platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <div className="logo-plaque rounded-xl px-3.5 py-2">
              <Image
                src="/images/brand/sap-gold-partner.png"
                alt="SAP Gold Partner"
                width={96}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="logo-plaque rounded-xl px-3.5 py-2">
              <Image
                src="/images/brand/oracle-partner.png"
                alt="Oracle Partner"
                width={90}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="logo-plaque rounded-xl px-3 py-2">
              <Image
                src="/images/brand/iso-27001.png"
                alt="ISO/IEC 27001:2022 Certified"
                width={44}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us — Warm Architectural Canvas */}
      <section className="light-canvas arch-grid-light border-t border-[#0B1220]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel tone="light">WHY ENTERPRISES PARTNER WITH INK IT</MonoLabel>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.whyChooseUs.map((item, idx) => (
              <div
                key={item.title}
                className="editorial-card-light rounded-2xl p-6"
              >
                <span className="font-mono text-[11px] font-medium text-[#00A397]">
                  0{idx + 1}
                </span>
                <h2 className="mt-3 text-xl font-medium text-[#0B1220]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2014–2026 Timeline */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>OUR JOURNEY</MonoLabel>
          <KineticText
            as="h2"
            mode="scrub"
            text="Twelve Years of Verified Milestones."
            className="mt-4 text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.08] tracking-[-0.025em] text-white"
          />

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {config.storyTimeline.map((entry) => (
              <div
                key={entry.year}
                className="grid gap-4 py-7 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-xl font-light tracking-tight text-sky-300 sm:text-2xl">
                    {entry.year}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <p className="text-base leading-relaxed text-[#CFE0F2]">
                    {entry.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations & Delivery Footprint */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MonoLabel>CERTIFICATIONS & RECOGNITION</MonoLabel>
              <ul className="mt-6 space-y-3">
                {config.certifications.map((c) => (
                  <li
                    key={c}
                    className="titanium-surface rounded-xl px-5 py-3.5 text-sm text-white"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <MonoLabel>GLOBAL DELIVERY CENTRES</MonoLabel>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {offices.map((o, i) => (
                  <div
                    key={`${o.city}-${i}`}
                    className="titanium-surface rounded-xl p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                      {o.region}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {o.country} · {o.city}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
            <h2 className="text-2xl font-light text-white">
              Ready to partner with our global team?
            </h2>
            <MagneticButton variant="primary" href="/enquiry" cursorLabel="TALK">
              Start a Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
