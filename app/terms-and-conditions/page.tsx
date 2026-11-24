import type { Metadata } from "next";
import { MonoLabel } from "@/components/ui/MonoLabel";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions governing use of the INK IT Solutions website.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/terms-and-conditions",
  },
};

export default function TermsPage() {
  return (
    <main className="relative z-10 pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <MonoLabel>LEGAL</MonoLabel>
        <h1 className="headline-gradient mt-4 text-4xl font-light tracking-tight sm:text-5xl">
          Terms & Conditions
        </h1>
        <div className="mt-10 space-y-6 border-t border-white/10 pt-8 text-sm leading-relaxed text-[#B2C7DF]">
          <p>
            By accessing and using the INK IT Solutions website (inkitsolutions.com.au), you agree to comply with these Terms & Conditions and all applicable laws.
          </p>
          <p>
            SAP, SAP S/4HANA, SAP SuccessFactors, SAP Field Service Management, SAP Customer Experience, SAP BTP, SAP Signavio, SAP Ariba, SAP Fieldglass, SAP Analytics Cloud, SAP Joule, and other SAP products and services mentioned herein are trademarks or registered trademarks of SAP SE in Germany and other countries. Oracle and PeopleSoft are registered trademarks of Oracle Corporation.
          </p>
          <p>
            All proprietary content, software solutions (including HR Imprint, ChatINK, and SAPBlox), and brand materials published on this site remain the intellectual property of INK IT Solutions.
          </p>
          <p>
            For enquiries regarding these terms, please contact{" "}
            <a href="mailto:info@inkitsolutions.com.au" className="text-sky-300 hover:underline">
              info@inkitsolutions.com.au
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
