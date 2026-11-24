import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";

export const metadata: Metadata = {
  title: "Centre of Excellence (GCC)",
  description:
    "Explore INK IT Solutions' Global Competency Centre across India, Malaysia, and Australia — home to the 24-month Young Talent Program and Discoverr.AI Startup Incubation Centre.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/gcc",
  },
};

export default function GccPage() {
  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>CENTRE OF EXCELLENCE · GLOBAL COMPETENCY CENTRE</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={3}
            text="Nurturing Next-Generation SAP, AI & Enterprise Architects."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#C6D8EC]">
            Spanning India, Malaysia, and Australia, INK IT’s Global Competency Centre (GCC) provides structured mentorship, certification pathways, live enterprise project immersion, and venture incubation over 2+ years.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="titanium-surface flex flex-col justify-between rounded-2xl p-8">
            <div>
              <MonoLabel>PROGRAM 01 · 24 MONTHS</MonoLabel>
              <h2 className="mt-4 text-3xl font-light text-white">
                Young Talent Program (YTP)
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B2C7DF]">
                Designed for recent graduates and final-year students to launch an accelerated consulting career. Participants complete a comprehensive 24-month journey covering SAP & Oracle fundamentals, industry-recognised certifications, and hands-on delivery on live global client implementations as Associate SAP Consultants.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#DCE8F6]">
                <li>· 24-month structured capability & mentorship track</li>
                <li>· Industry-recognised SAP & enterprise certifications</li>
                <li>· Live global project exposure across ANZ, APAC & MEA</li>
              </ul>
            </div>
            <div className="mt-8">
              <MagneticButton variant="primary" href="/enquiry?need=Other" cursorLabel="APPLY">
                Enquire About YTP
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          <div className="titanium-surface flex flex-col justify-between rounded-2xl p-8">
            <div>
              <MonoLabel>PROGRAM 02 · VENTURE INCUBATION</MonoLabel>
              <h2 className="mt-4 text-3xl font-light text-white">
                Discoverr.AI Startup Incubation Centre
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B2C7DF]">
                A launchpad igniting entrepreneurial engineering among graduates and third/final-year students. Teams bring real-world problem statements through expert business-value validation, architecture mentoring, and Minimum Viable Product (MVP) execution.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#DCE8F6]">
                <li>· Expert market & architecture validation</li>
                <li>· End-to-end MVP engineering & integration mentoring</li>
                <li>· Real-world enterprise pilot opportunities</li>
              </ul>
            </div>
            <div className="mt-8">
              <MagneticButton variant="outlined" href="/case-study/chatink-gateway-to-start-conversation" cursorLabel="VIEW">
                See Product Innovation: ChatINK
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
