import Image from "next/image";
import Link from "next/link";
import { getOffices, getSiteConfig } from "@/lib/cms";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";

export function Footer() {
  const config = getSiteConfig();
  const hq = getOffices().find((o) => o.isHQ) || getOffices()[0];

  return (
    <footer
      id="site-footer"
      className="relative z-10 overflow-hidden bg-gradient-to-t from-[#020408]/90 via-[#03060C]/45 to-transparent pt-24 pb-14"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <ScrollLineDraw className="mb-16" />
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + Accreditations */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/inkit-white-logo.svg"
                alt="INK IT Solutions"
                width={156}
                height={42}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9BB0CA]">
              Global SAP Gold Partner & Enterprise Applications Consultancy established in Australia in 2014. Connecting people, processes, and technology across 6+ regions.
            </p>

            {/* Verified Partner & Security Plaques */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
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

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#758FAD]">
                Solutions
              </p>
              <ul className="space-y-2.5 text-sm text-[#B3C5DB]">
                <li>
                  <Link href="/services" className="transition-colors hover:text-white">
                    All SAP & Oracle Services
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="transition-colors hover:text-white">
                    Packaged Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services/sap-s-4-hana" className="transition-colors hover:text-white">
                    SAP S/4HANA Cloud
                  </Link>
                </li>
                <li>
                  <Link href="/services/successfactors" className="transition-colors hover:text-white">
                    SAP SuccessFactors
                  </Link>
                </li>
                <li>
                  <Link href="/services/peoplesoft" className="transition-colors hover:text-white">
                    Oracle PeopleSoft
                  </Link>
                </li>
                <li>
                  <Link href="/services/sap-btp-service" className="transition-colors hover:text-white">
                    SAP BTP & Joule AI
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#758FAD]">
                Company
              </p>
              <ul className="space-y-2.5 text-sm text-[#B3C5DB]">
                <li>
                  <Link href="/about-us" className="transition-colors hover:text-white">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/case-study" className="transition-colors hover:text-white">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/gcc" className="transition-colors hover:text-white">
                    Centre of Excellence
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="transition-colors hover:text-white">
                    Insights & Media
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="transition-colors hover:text-white">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#758FAD]">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm text-[#B3C5DB]">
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
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={config.careersPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Careers Portal
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Melbourne HQ */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#758FAD]">
              Melbourne HQ
            </p>
            <p className="text-sm leading-relaxed text-[#C9D9EC]">{hq.address}</p>
            <div className="mt-4 space-y-1.5 text-sm">
              <p>
                <a href={`mailto:${config.email}`} className="text-sky-300 transition-colors hover:text-sky-200 hover:underline">
                  {config.email}
                </a>
              </p>
              <p>
                <a href="tel:+61423297917" className="text-[#A5BAD2] transition-colors hover:text-white">
                  {config.phone}
                </a>
              </p>
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#758FAD]">
              AU · US · MY · AE · SA · IN
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#738CA8] sm:flex-row sm:items-center">
          <p>© 2026 INK IT Solutions. All rights reserved. ISO/IEC 27001:2022 Certified.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#C8D9EC]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-[#C8D9EC]">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
