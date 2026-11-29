import type { Metadata } from "next";
import { Suspense } from "react";
import { getOffices, getSiteConfig } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";
import { EnquiryWizard } from "@/components/enquiry/EnquiryWizard";

export const metadata: Metadata = {
  title: "Contact Us & Global Offices",
  description:
    "Reach INK IT Solutions across Australia (Melbourne HQ & Adelaide), USA, Malaysia, UAE, KSA, and India (Jaipur, Bengaluru, Hyderabad, Noida).",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/contact-us",
  },
};

export default function ContactUsPage() {
  const offices = getOffices();
  const config = getSiteConfig();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>COME AND FIND US</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            text="We Are Here to Help."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#BED1E6]">
            Get in touch with our regional offices or nearshore & offshore Global Delivery Centres across six countries.
          </p>
          <p className="mt-3 text-sm text-sky-300">
            {config.email} · {config.phone}
          </p>
        </div>
      </section>

      <section className="light-canvas arch-grid-light border-t border-[#0B1220]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel tone="light">REGIONAL &amp; DELIVERY FOOTPRINT</MonoLabel>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office, idx) => (
              <div
                key={`${office.city}-${idx}`}
                className={`editorial-card-light rounded-2xl p-6 ${
                  office.isHQ ? "border-[#00A397]/60 ring-1 ring-[#00A397]/20" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397]">
                    {office.region}
                  </span>
                  {office.isHQ && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A397]/12 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#00A397]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00A397]" />
                      Global HQ
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-xl font-medium text-[#0B1220]">
                  {office.country} — {office.city}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {office.address}
                </p>
                {office.phone && (
                  <p className="mt-3 font-mono text-xs text-[#1976D2]">
                    {office.phone}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-[#0B1220]/12 bg-[#060B15] p-7 text-white sm:p-10">
            <MonoLabel>DIRECT PROJECT ENQUIRY</MonoLabel>
            <div className="mt-6 max-w-3xl">
              <Suspense fallback={null}>
                <EnquiryWizard />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
