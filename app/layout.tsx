import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { EnvironmentProvider } from "@/components/environment/EnvironmentContext";
import { EnvironmentShell } from "@/components/environment/EnvironmentShell";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { CustomCursor } from "@/components/ui/CustomCursor";

const interTight = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const interSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inkitsolutions.com.au"),
  title: {
    default: "INK IT Solutions — SAP Gold Partner & Enterprise Intelligence",
    template: "%s | INK IT Solutions",
  },
  description:
    "Global SAP Gold Partner, SAP PCOE Partner, and Oracle Partner established in Australia in 2014. Delivering SAP S/4HANA, Customer Experience, SuccessFactors, PeopleSoft, BTP, and Business AI solutions.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "INK IT Solutions",
    title: "INK IT Solutions — Engineering the Future of Enterprise Intelligence",
    description:
      "Connecting people, processes, and technology through intelligent SAP and enterprise applications solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INK IT Solutions",
    url: "https://www.inkitsolutions.com.au",
    foundingDate: "2014",
    email: "info@inkitsolutions.com.au",
    telephone: "+61 423 29 7917",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suite 119, 370 St Kilda Road",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      postalCode: "3004",
      addressCountry: "AU",
    },
    sameAs: [
      "https://www.linkedin.com/company/ink-it-solutions/",
      "https://partnerfinder.sap.com/profile/0001722919",
    ],
  };

  return (
    <html
      lang="en"
      className={`${interTight.variable} ${interSans.variable} ${ibmPlexMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#07090A] text-[#F3F6F5] flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <EnvironmentProvider>
          <EnvironmentShell />
          <CustomCursor />
          <SmoothScrollProvider>
            <Navbar />
            <RouteTransition>{children}</RouteTransition>
            <Footer />
          </SmoothScrollProvider>
        </EnvironmentProvider>
      </body>
    </html>
  );
}
