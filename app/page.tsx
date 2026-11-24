import type { Metadata } from "next";
import { HomepageExperience } from "@/components/home/HomepageExperience";

export const metadata: Metadata = {
  title: "INK IT Solutions — Engineering the Future of Enterprise Intelligence",
  description:
    "SAP Gold Partner, SAP PCOE Partner, Oracle Partner, and ISO/IEC 27001:2022 certified consultancy delivering SAP S/4HANA, CX, SuccessFactors, PeopleSoft, BTP, and Business AI solutions.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/",
  },
};

export default function HomePage() {
  return <HomepageExperience />;
}
