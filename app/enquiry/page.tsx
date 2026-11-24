import type { Metadata } from "next";
import { Suspense } from "react";
import { getOffices, getSiteConfig } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";
import { EnquiryWizard } from "@/components/enquiry/EnquiryWizard";

export const metadata: Metadata = {
  title: "Start a Conversation — Project Enquiry",
  description:
    "Connect with INK IT Solutions' SAP Gold Partner, SuccessFactors, Customer Experience, PeopleSoft, and BTP architects across Australia, APAC, MEA, and USA.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/enquiry",
  },
};

export default function EnquiryPage() {
  const offices = getOffices();
  const config = getSiteConfig();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>START A BUSINESS CONVERSATION</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={3}
            text="Tell Us About Your Enterprise Landscape."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#BED1E6]">
            Share your current systems, objectives, and timeline. Your brief goes directly to our Melbourne HQ and regional delivery leads.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="titanium-surface rounded-2xl p-10 text-sm text-[#8EA7C4]">
                  Loading enquiry workspace...
                </div>
              }
            >
              <EnquiryWizard />
            </Suspense>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="titanium-surface rounded-2xl p-7">
              <MonoLabel>DIRECT CHANNELS</MonoLabel>
              <div className="mt-4 space-y-2 text-sm">
                <p className="text-white">
                  Email:{" "}
                  <a href={`mailto:${config.email}`} className="text-sky-300 hover:underline">
                    {config.email}
                  </a>
                </p>
                <p className="text-[#B6C9DF]">
                  Melbourne HQ Phone:{" "}
                  <a href="tel:+61423297917" className="text-white hover:underline">
                    {config.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="titanium-surface rounded-2xl p-7">
              <MonoLabel>GLOBAL OFFICES & DELIVERY CENTRES</MonoLabel>
              <div className="mt-5 max-h-[460px] space-y-5 overflow-y-auto pr-2">
                {offices.map((o, i) => (
                  <div
                    key={`${o.city}-${i}`}
                    className="border-b border-white/[0.07] pb-4 last:border-none last:pb-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                      {o.region}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {o.country} — {o.city}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9BB2CD]">
                      {o.address}
                    </p>
                    {o.phone && (
                      <p className="mt-1 font-mono text-[11px] text-[#7D97B8]">
                        {o.phone}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
