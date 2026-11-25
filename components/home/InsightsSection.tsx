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
      className="relative overflow-x-clip py-14 sm:py-20 lg:flex lg:h-[calc(100svh-76px)] lg:max-h-[860px] lg:flex-col lg:justify-between lg:py-5 xl:py-6"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 sm:px-8 lg:min-h-0 lg:px-12">
        {/* Top Editorial Header */}
        <div className="shrink-0">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <MonoLabel>INSIGHTS & MEDIA</MonoLabel>
                <span className="inline-flex items-center rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-sky-300 tabular-nums">
                  {String(pressReleases.length + blogs.length).padStart(2, "0")} Published
                </span>
              </div>
              <KineticText
                as="h2"
                mode="scrub"
                highlightWords={["Milestones,", "Perspectives."]}
                text="Milestones, Awards & Engineering Perspectives."
                className="mt-2 text-[clamp(1.6rem,2.75vw,2.45rem)] font-light leading-[1.08] tracking-[-0.03em] text-white"
              />
            </div>

            <MagneticButton variant="outlined" href="/insights" cursorLabel="READ">
              Explore All Insights & Events
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <ScrollLineDraw className="mt-4" />
        </div>

        {/* Asymmetric 12-Column Editorial Split */}
        <div
          ref={gridRef}
          className="mt-6 grid gap-6 lg:mt-0 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          {/* Press Releases & Awards */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.75)]" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8DA7C4]">
                  Latest Press Releases & Recognition
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#6E86A3] tabular-nums">
                {String(featuredNews.length).padStart(2, "0")}
              </span>
            </div>

            <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060B15]/55 backdrop-blur-md">
              {featuredNews.map((item) => {
                const isExternal = item.newsType === "external" && item.externalUrl;
                const href = isExternal
                  ? item.externalUrl!
                  : `/insights?tab=press#${item.slug}`;
                const content = (
                  <>
                    <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[#86A0BE]">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums">{item.publishedDate}</span>
                        <span className="rounded border border-sky-300/20 bg-sky-400/[0.06] px-1.5 py-0.5 text-[9px] text-sky-200">
                          Press Release
                        </span>
                      </div>
                      {isExternal && (
                        <span className="text-[9px] text-[#6E86A3]">External</span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-start justify-between gap-4">
                      <span className="line-clamp-1 text-[15px] font-normal leading-snug text-white transition-colors group-hover:text-sky-200 sm:text-[15.5px]">
                        {item.title}
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#86A0BE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                    </div>
                    {item.excerpt && (
                      <p className="mt-1 line-clamp-1 text-[12.5px] leading-relaxed text-[#9EB5CF]">
                        {item.excerpt}
                      </p>
                    )}
                  </>
                );

                return (
                  <div
                    key={item.id}
                    data-insight-card
                    className="group transition-colors hover:bg-white/[0.03]"
                  >
                    {isExternal ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="READ"
                        className="block px-4 py-3 sm:px-5 sm:py-3.5"
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        data-cursor="READ"
                        className="block px-4 py-3 sm:px-5 sm:py-3.5"
                      >
                        {content}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Blogs */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.75)]" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8DA7C4]">
                  Featured Articles
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#6E86A3] tabular-nums">
                {String(featuredBlogs.length).padStart(2, "0")}
              </span>
            </div>

            <div className="space-y-3">
              {featuredBlogs.map((blog) => {
                const summary =
                  blog.excerpt?.trim() ||
                  blog.contentParagraphs?.find((p) => p.length > 48) ||
                  "";
                return (
                  <SpotlightCard
                    key={blog.slug}
                    tilt
                    cursorLabel="READ"
                    accentColor="rgba(45, 212, 191, 0.14)"
                    className="group transition hover:border-sky-300/45"
                  >
                    <Link
                      href={`/insights/${blog.slug}`}
                      data-insight-card
                      className="block p-4 sm:px-5 sm:py-4"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#849FBE]">
                        <span className="tabular-nums">{blog.publishedDate}</span>
                        <span className="rounded-md border border-teal-300/20 bg-teal-400/[0.06] px-2 py-0.5 text-[9px] text-teal-200">
                          {blog.category}
                        </span>
                      </div>
                      <div className="mt-2 flex items-start justify-between gap-3">
                        <h3 className="line-clamp-2 text-[14.5px] font-medium leading-snug text-white transition-colors group-hover:text-sky-200">
                          {blog.title}
                        </h3>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#86A0BE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                      </div>
                      {summary && (
                        <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.48] text-[#9EB5CF]">
                          {summary}
                        </p>
                      )}
                    </Link>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Subtle Bottom Editorial Telemetry */}
        <div className="hidden shrink-0 items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E86A3] lg:flex">
          <span>Press, Recognition & Engineering Notes</span>
          <span className="tabular-nums">
            Latest Update · {featuredNews[0]?.publishedDate ?? ""}
          </span>
        </div>
      </div>
    </section>
  );
}
