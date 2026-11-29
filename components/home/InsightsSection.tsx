"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getInsights } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function InsightsSection() {
  const { pressReleases, blogs } = getInsights();
  const featuredNews = pressReleases.slice(0, 4);
  const leadBlog = blogs[0];
  const secondaryBlogs = blogs.slice(1, 3);

  return (
    <section
      data-chapter="8"
      className="light-canvas relative overflow-x-clip border-t border-[#0B1220]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B1220]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <MonoLabel tone="light">08 · INSIGHTS &amp; MEDIA</MonoLabel>
              <span className="rounded-full bg-[#00A397]/12 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#00A397] tabular-nums">
                {String(pressReleases.length + blogs.length).padStart(2, "0")} Published
              </span>
            </div>
            <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#0B1220]">
              Milestones, awards &amp;{" "}
              <span className="font-normal text-[#00A397]">engineering notes.</span>
            </h2>
          </div>

          <MagneticButton variant="dark" href="/insights" cursorLabel="READ">
            Explore All Insights &amp; Events
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Magazine Editorial Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Featured Engineering Perspectives */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                Engineering Perspectives
              </span>
              <Link
                href="/blogs"
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397] hover:underline"
              >
                All Articles →
              </Link>
            </div>

            {leadBlog && (
              <Link
                href={`/insights/${leadBlog.slug}`}
                data-cursor="READ"
                className="editorial-card-light group flex flex-col justify-between rounded-3xl p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                    <span className="rounded-full bg-[#00A397]/12 px-2.5 py-1 text-[#00A397]">
                      {leadBlog.category}
                    </span>
                    <span className="tabular-nums">{leadBlog.publishedDate}</span>
                  </div>
                  <h3 className="mt-5 text-[clamp(1.4rem,2.2vw,1.95rem)] font-light leading-[1.2] tracking-[-0.025em] text-[#0B1220] transition-colors group-hover:text-[#00A397]">
                    {leadBlog.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.68] text-[#475569]">
                    {leadBlog.excerpt?.trim() ||
                      leadBlog.contentParagraphs?.find((p) => p.length > 48) ||
                      ""}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#0B1220]/8 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0B1220]">
                  <span>Featured Article</span>
                  <ArrowUpRight className="h-4 w-4 text-[#00A397] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {secondaryBlogs.map((blog) => (
                <Link
                  key={blog.slug}
                  href={`/insights/${blog.slug}`}
                  data-cursor="READ"
                  className="editorial-card-light group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#64748B]">
                      <span className="text-[#1976D2]">{blog.category}</span>
                      <span className="tabular-nums">{blog.publishedDate}</span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-[15px] font-medium leading-snug text-[#0B1220] transition-colors group-hover:text-[#00A397]">
                      {blog.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#64748B] group-hover:text-[#00A397]">
                    Read Note
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Press Releases & Recognition Ledger */}
          <div className="flex flex-col lg:col-span-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                Press Releases &amp; Recognition
              </span>
              <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
                {String(featuredNews.length).padStart(2, "0")} Items
              </span>
            </div>

            <div className="flex-1 divide-y divide-[#0B1220]/10 rounded-3xl border border-[#0B1220]/10 bg-[#F3EFE7] px-6 py-2 sm:px-8">
              {featuredNews.map((item) => {
                const isExternal = item.newsType === "external" && item.externalUrl;
                const href = isExternal
                  ? item.externalUrl!
                  : `/insights?tab=press#${item.slug}`;
                const inner = (
                  <div className="py-5">
                    <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[#64748B]">
                      <div className="flex items-center gap-2.5">
                        <span className="tabular-nums">{item.publishedDate}</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[9px] text-[#1976D2]">
                          Press Release
                        </span>
                      </div>
                      {isExternal && (
                        <span className="text-[9px] text-[#64748B]">External</span>
                      )}
                    </div>
                    <div className="mt-2.5 flex items-start justify-between gap-4">
                      <span className="text-[16px] font-medium leading-snug text-[#0B1220] transition-colors group-hover:text-[#00A397]">
                        {item.title}
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00A397]" />
                    </div>
                    {item.excerpt && (
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#475569]">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                );

                return isExternal ? (
                  <a
                    key={item.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="READ"
                    className="group block"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={href}
                    data-cursor="READ"
                    className="group block"
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
