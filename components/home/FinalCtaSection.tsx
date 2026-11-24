"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function FinalCtaSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.97, opacity: 0.45, y: 20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 92%",
            end: "top 55%",
            scrub: 0.45,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      data-chapter="9"
      className="relative flex flex-col justify-center overflow-x-clip py-24 sm:py-32 lg:min-h-[78svh]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(45,212,191,0.12),transparent_72%)]"
      />
      <div
        ref={stageRef}
        className="relative z-10 mx-auto max-w-[1380px] px-5 text-center will-change-transform sm:px-8 lg:px-12"
      >
        <MonoLabel>START YOUR TRANSFORMATION</MonoLabel>
        <KineticText
          as="h2"
          mode="word"
          gradientFromWord={4}
          text="Let’s shape what’s next for your enterprise."
          className="mx-auto mt-6 max-w-3xl text-[clamp(2.35rem,5.2vw,4.45rem)] font-light leading-[1.05] tracking-[-0.032em] text-white"
        />
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#C2D4E8] sm:text-lg sm:font-light">
          Speak directly with our SAP, SuccessFactors, CX, PeopleSoft, and BTP architects across Melbourne, Adelaide, Kuala Lumpur, Dubai, Riyadh, India, and the US.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="primary" href="/enquiry" cursorLabel="START">
            Start a Conversation
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton variant="outlined" href="/contact-us" cursorLabel="OFFICES">
            View Regional Offices
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
