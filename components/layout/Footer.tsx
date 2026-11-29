import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getOffices, getSiteConfig } from "@/lib/cms";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";

export function Footer() {
  const config = getSiteConfig();
  const hq = getOffices().find((o) => o.isHQ) || getOffices()[0];

  const footerSolutions = [
    { label: "SAP S/4HANA Cloud", href: "/services/sap-s-4-hana" },
    { label: "SAP SuccessFactors", href: "/services/successfactors" },
    { label: "Oracle PeopleSoft", href: "/services/peoplesoft" },
    { label: "SAP BTP & Joule AI", href: "/services/sap-btp-service" },
    { label: "SAP Customer Experience", href: "/services/sap-sales-service-cloud" },
    { label: "RISE with SAP", href: "/services/rise-with-sap" },
  ];

  const footerCompany = [
    { label: "Our Story", href: "/about-us" },
    { label: "Case Studies", href: "/case-study" },
    { label: "Centre of Excellence", href: "/gcc" },
    { label: "Insights & Media", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Gallery", href: "/gallery" },
  ];

  return (
    <footer
      id="site-footer"
      className="relative z-10 overflow-hidden bg-gradient-to-t from-[#020408] via-[#03060C]/65 to-transparent"
    >
      {/* Top ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(56,189,248,0.055),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <ScrollLineDraw className="pt-16 sm:pt-20" />

        {/* Manifesto tagline */}
        <div className="mt-10 mb-12 max-w-3xl">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#5A738C] mb-3">
            Enterprise Intelligence · Established 2014
          </p>
          <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-[1.12] tracking-[-0.025em] text-white/90">
            Connecting people, processes and technology through intelligent SAP and enterprise applications built to scale.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand + Accreditations */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block transition-opacity hover:opacity-90">
              <Image
                src="/images/brand/inkit-white-logo.svg"
                alt="INK IT Solutions"
                width={156}
                height={42}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.68] text-[#8AA3BE]">
              Global SAP Gold Partner & Enterprise Applications Consultancy established in Australia in 2014. Operating across APAC, MEA and North America.
            </p>

            {/* Verified Partner & Security Plaques */}
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#6E86A3]">
                Verified Enterprise Accreditations
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={config.sapPartnerProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-plaque rounded-xl px-3 py-2"
                  title="SAP Partner Finder Profile"
                >
                  <Image
                    src="/images/brand/sap-gold-partner.png"
                    alt="SAP Gold Partner"
                    width={92}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </a>
                <div className="logo-plaque rounded-xl px-3 py-2">
                  <Image
                    src="/images/brand/oracle-partner.png"
                    alt="Oracle Partner"
                    width={88}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div className="logo-plaque rounded-xl px-2.5 py-2">
                  <Image
                    src="/images/brand/iso-27001.png"
                    alt="ISO/IEC 27001:2022 Certified"
                    width={44}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="mt-6 space-y-1.5">
              <a
                href={`mailto:${config.email}`}
                className="block text-[13px] text-sky-300/90 transition-colors hover:text-sky-200"
              >
                {config.email}
              </a>
              <a
                href="tel:+61423297917"
                className="block text-[13px] text-[#A5BAD2] tabular-nums transition-colors hover:text-white"
              >
                {config.phone}
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D96B5]">
                <span className="h-1 w-1 rounded-full bg-sky-400/75" aria-hidden="true" />
                Solutions
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-[#A9BED6]">
                <li>
                  <Link href="/services" className="transition-colors hover:text-white">
                    All SAP &amp; Oracle Services
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="transition-colors hover:text-white">
                    Packaged Accelerators
                  </Link>
                </li>
                {footerSolutions.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="transition-colors hover:text-white">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D96B5]">
                <span className="h-1 w-1 rounded-full bg-teal-400/75" aria-hidden="true" />
                Company
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-[#A9BED6]">
                {footerCompany.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="transition-colors hover:text-white">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D96B5]">
                <span className="h-1 w-1 rounded-full bg-cyan-400/75" aria-hidden="true" />
                Connect
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-[#A9BED6]">
                <li>
                  <Link href="/enquiry" className="transition-colors hover:text-white">
                    Start a Conversation
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="transition-colors hover:text-white">
                    Global Offices
                  </Link>
                </li>
                <li>
                  <a
                    href={config.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3 text-[#6E86A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                  </a>
                </li>
                <li>
                  <a
                    href={config.careersPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Careers Portal</span>
                    <ArrowUpRight className="h-3 w-3 text-[#6E86A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Melbourne HQ Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/[0.09] bg-[#060B15]/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D96B5]">
                  {hq.city} HQ
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/20 bg-teal-400/[0.07] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-teal-200">
                  <span className="live-dot" />
                  Global Hub
                </span>
              </div>

              <p className="mt-3.5 text-[13px] leading-[1.6] text-[#C9D9EC]">
                {hq.address}
              </p>

              <div className="mt-4 border-t border-white/[0.07] pt-3.5">
                <p className="mb-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6E86A3]">
                  Regional Hubs
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Melbourne", "Adelaide", "Kuala Lumpur", "Dubai", "Riyadh", "India", "United States"].map((city) => (
                    <span
                      key={city}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8AA5C4]"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Status Rail */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pb-10 pt-6 text-xs text-[#738CA8] sm:flex-row sm:items-center sm:pb-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
            <p>© 2026 INK IT Solutions Pty Ltd. All rights reserved.</p>
            <span className="hidden h-3 w-px bg-white/[0.1] sm:inline-block" aria-hidden="true" />
            <p>ISO/IEC 27001:2022 Certified (LIC.2025-13155)</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#C8D9EC]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-[#C8D9EC]">
              Terms &amp; Conditions
            </Link>
            <span className="hidden h-3 w-px bg-white/[0.1] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#849FBE]">
              <span className="live-dot" />
              24/7 AMS Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
