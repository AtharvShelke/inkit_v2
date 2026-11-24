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

      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>REGIONAL & DELIVERY FOOTPRINT</MonoLabel>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office, idx) => (
              <div
                key={`${office.city}-${idx}`}
                className={`titanium-surface rounded-2xl p-6 ${
                  office.isHQ ? "border-sky-300/45" : ""
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                  {office.region}
                </span>
                <h2 className="mt-2 text-xl font-normal text-white">
                  {office.country} — {office.city}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A4BBD4]">
                  {office.address}
                </p>
                {office.phone && (
                  <p className="mt-3 font-mono text-xs text-teal-200">
                    {office.phone}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-20">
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
