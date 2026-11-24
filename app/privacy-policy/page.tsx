import type { Metadata } from "next";
import { MonoLabel } from "@/components/ui/MonoLabel";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "INK IT Solutions Privacy Policy — commitment to the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/privacy-policy",
  },
};

const POLICY_SECTIONS = [
  {
    title: "1. Introduction",
    body: "INK IT Solutions is committed to protecting your privacy and complying with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). This policy outlines how we collect, use, store, and disclose your personal information.",
  },
  {
    title: "2. What Information We Collect",
    body: "We may collect personal information such as your full name, business email address, phone number, company name, job title, and any project details you provide when interacting with us.",
  },
  {
    title: "3. How We Collect Information",
    body: "We collect personal information when you contact us via phone, email, or web enquiry forms, inquire about our services, or sign up for newsletters, webinars, or events.",
  },
  {
    title: "4. How We Use Your Information",
    body: "We use your information to respond to enquiries, deliver requested SAP and enterprise consulting services, manage client relationships, and comply with legal obligations.",
  },
  {
    title: "5. Data Security",
    body: "INK IT Solutions operates an ISO/IEC 27001:2022 certified Information Security Management System (ISMS) designed to safeguard information assets against unauthorised access, disclosure, or loss.",
  },
  {
    title: "6. Contact Us",
    body: "For privacy enquiries or access requests, contact info@inkitsolutions.com.au or write to Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="relative z-10 pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <MonoLabel>LEGAL · LAST UPDATED MAY 22, 2025</MonoLabel>
        <h1 className="headline-gradient mt-4 text-4xl font-light tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
          {POLICY_SECTIONS.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-xl font-normal text-white">{sec.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B2C7DF]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
