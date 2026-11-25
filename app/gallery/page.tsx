import type { Metadata } from "next";
import { getInsights } from "@/lib/cms";
import { KineticText } from "@/components/ui/KineticText";
import { GalleryClient } from "@/components/media/GalleryClient";
import {
  HeroScrollCue,
  ServicesScrollProgress,
} from "@/components/services/ServicesScrollIndicator";

export const metadata: Metadata = {
  title: "Life at INK IT — Events & Gallery",
  description:
    "Explore INK IT Solutions' global events, SAP Sapphire milestones, team celebrations, and community moments across Australia, India, and Singapore.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/gallery",
  },
};

export default function GalleryPage() {
  const { events } = getInsights();
  const totalPhotos = events.reduce(
    (sum, ev) =>
      sum + (ev.galleryImages?.length || (ev.thumbnailImage ? 1 : 0)),
    0
  );

  const specs = [
    { value: String(events.length), label: "Global events & milestones" },
    { value: String(totalPhotos), label: "Captured moments" },
    { value: "4 Hubs", label: "Melbourne · Sydney · Bengaluru · SG" },
  ];

  return (
    <main className="relative z-10">
      <ServicesScrollProgress />

      {/* Apple Photos / Events Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-5 sm:pt-28 sm:pb-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(148,197,255,0.11)_0%,transparent_68%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[12.5px] font-medium tracking-[0.02em] text-sky-300/90">
              Life at INK IT
            </p>
            <KineticText
              as="h1"
              mode="word"
              immediate
              gradientFromWord={3}
              text="Global Milestones, Events & Team Culture."
              className="mt-3 text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white"
            />
            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#9FB1C6] sm:text-[17.5px]">
              From SAP Sapphire and customer go-lives to studio celebrations
              across Australia, India, and Singapore.
            </p>
          </div>

          <div className="mx-auto mt-10 grid w-full max-w-3xl grid-cols-1 gap-y-5 border-y border-white/[0.08] py-5 sm:mt-12 sm:grid-cols-3 sm:gap-x-8 sm:py-6">
            {specs.map((spec) => (
              <div key={spec.label} className="text-center">
                <p className="headline-gradient-soft text-xl font-medium tracking-[-0.025em] tabular-nums sm:text-2xl">
                  {spec.value}
                </p>
                <p className="mt-1 text-[12.5px] text-[#8A9DB3]">{spec.label}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroScrollCue targetId="gallery-showcase" />
      </section>

      <div id="gallery-showcase" className="scroll-mt-20">
        <GalleryClient events={events} />
      </div>
    </main>
  );
}
