"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { getInsights } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function InsightsSection() {
  const { pressReleases, blogs } = getInsights();
  const featuredNews = pressReleases.slice(0, 4);
  const featuredBlogs = blogs.slice(0, 3);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const el = gridRef.current;
    if (!el || reducedMotion) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-insight-card]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.065,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      data-chapter="8"
      className="relative overflow-x-clip py-16 sm:py-24 lg:flex lg:min-h-[calc(100svh-76px)] lg:flex-col lg:justify-center lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <MonoLabel>INSIGHTS & MEDIA</MonoLabel>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["Milestones,", "Perspectives."]}
              text="Milestones, Awards & Engineering Perspectives."
              className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.07] tracking-[-0.028em] text-white"
            />
          </div>
          <MagneticButton variant="outlined" href="/insights" cursorLabel="READ">
            Explore All Insights & Events
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <ScrollLineDraw className="mt-12" />

        <div ref={gridRef} className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Press Releases & Awards */}
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8DA7C4]">
              Latest Press Releases & Recognition
            </p>
            <div className="divide-y divide-white/[0.08]">
              {featuredNews.map((item) => {
                const isExternal = item.newsType === "external" && item.externalUrl;
                const href = isExternal
                  ? item.externalUrl!
                  : `/insights?tab=press#${item.slug}`;
                return (
                  <div key={item.id} data-insight-card className="group py-5">
                    <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#86A0BE]">
                      <span>{item.publishedDate}</span>
                      <span>·</span>
                      <span className="text-sky-300">PRESS RELEASE</span>
                    </div>
                    {isExternal ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="READ"
                        className="mt-2 flex items-start justify-between gap-4 text-lg font-light text-white transition-colors group-hover:text-sky-200"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#86A0BE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                      </a>
                    ) : (
                      <Link
                        href={href}
                        data-cursor="READ"
                        className="mt-2 flex items-start justify-between gap-4 text-lg font-light text-white transition-colors group-hover:text-sky-200"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#86A0BE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                      </Link>
                    )}
                    {item.excerpt && (
                      <p className="mt-2 line-clamp-2 text-sm text-[#A9BED6]">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Blogs */}
          <div className="lg:col-span-5">
            <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8DA7C4]">
              Featured Articles
            </p>
            <div className="space-y-4">
              {featuredBlogs.map((blog) => (
                <SpotlightCard
                  key={blog.slug}
                  tilt
                  cursorLabel="READ"
                  className="group transition hover:border-sky-300/45"
                >
                  <Link
                    href={`/insights/${blog.slug}`}
                    data-insight-card
                    className="block p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#849FBE]">
                      <span>{blog.publishedDate}</span>
                      <span className="text-teal-300">{blog.category}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-normal leading-snug text-white transition-colors group-hover:text-sky-200">
                      {blog.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1B8D1]">
                      {blog.excerpt}
                    </p>
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
