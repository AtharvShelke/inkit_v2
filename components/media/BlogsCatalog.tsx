"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Search, X } from "lucide-react";
import type { BlogArticle } from "@/lib/cms";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface BlogsCatalogProps {
  blogs: BlogArticle[];
}

function getBlogYear(dateStr: string): string {
  const match = dateStr.match(/\b(20\d{2})\b/);
  return match ? match[1] : "Archive";
}

function estimateReadTime(blog: BlogArticle): string {
  const text = blog.contentParagraphs.length
    ? blog.contentParagraphs.join(" ")
    : blog.excerpt;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.round(words / 200));
  return `${mins} min read`;
}

export function BlogsCatalog({ blogs }: BlogsCatalogProps) {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotionPref();

  const years = useMemo(() => {
    const set = new Set<string>();
    for (const b of blogs) set.add(getBlogYear(b.publishedDate));
    return ["All", ...Array.from(set).sort((a, b) => b.localeCompare(a))];
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      if (selectedYear !== "All" && getBlogYear(b.publishedDate) !== selectedYear) {
        return false;
      }
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    });
  }, [blogs, query, selectedYear]);

  const isFiltered = selectedYear !== "All" || query.trim().length > 0;
  const featured = !isFiltered ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;

  return (
    <section className="pb-28 sm:pb-36">
      {/* Apple Newsroom Frosted Bar */}
      <div className="sticky top-[74px] z-30 border-y border-white/[0.06] bg-[#030508]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <div
            role="tablist"
            aria-label="Filter articles by year"
            className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.035] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {years.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(year)}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    active ? "text-white" : "text-[#8C9FB5] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blogs-year-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : MOTION_TOKENS.ease.appleSpring
                      }
                      className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(0,0,0,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{year}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] font-medium text-[#7C91A8] tabular-nums md:inline">
              {filtered.length}{" "}
              {filtered.length === 1 ? "article" : "articles"}
            </span>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8FA6]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                aria-label="Search blog articles"
                className="apple-input h-9 w-full rounded-full pl-9 pr-8 text-[13px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#8C9FB5] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1280px] px-6 sm:mt-16 sm:px-10 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedYear}-${query}`}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
          >
            {/* Apple Newsroom Lead Story */}
            {featured && (
              <Link
                href={`/insights/${featured.slug}`}
                data-cursor="READ"
                className="group mb-10 grid overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_56px_-28px_rgba(0,0,0,0.88)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B12] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]">
                  {featured.thumbnailImage && (
                    <Image
                      src={featured.thumbnailImage}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                      priority
                    />
                  )}
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <p className="text-[12.5px] font-medium text-sky-300/90">
                      Latest · {featured.publishedDate} ·{" "}
                      {estimateReadTime(featured)}
                    </p>
                    <h2 className="mt-3 text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-white sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 line-clamp-4 text-[15px] leading-[1.6] text-[#9DB0C4]">
                      {featured.excerpt}
                    </p>
                  </div>

                  <span className="mt-8 inline-flex items-center gap-0.5 text-[13.5px] font-medium text-sky-300 group-hover:text-sky-200">
                    <span>Read full story</span>
                    <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            )}

            {/* Editorial Grid */}
            {rest.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/insights/${blog.slug}`}
                    data-cursor="READ"
                    className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.08] bg-gradient-to-b from-white/[0.055] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_-28px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/[0.18] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_60px_-24px_rgba(0,0,0,0.9)]"
                  >
                    <div>
                      {blog.thumbnailImage && (
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#070B12]">
                          <Image
                            src={blog.thumbnailImage}
                            alt={blog.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover opacity-88 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100"
                          />
                        </div>
                      )}
                      <div className="p-6 sm:p-7">
                        <p className="text-[12px] font-medium text-[#8A9FB5]">
                          {blog.publishedDate} · {estimateReadTime(blog)}
                        </p>
                        <h3 className="mt-2.5 line-clamp-2 text-[19px] font-medium leading-[1.3] tracking-[-0.015em] text-white transition-colors group-hover:text-sky-100">
                          {blog.title}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.6] text-[#97ABC0]">
                          {blog.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.07] px-6 py-4 sm:px-7">
                      <span className="text-[12px] text-[#7D91A8]">
                        {blog.category}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[13px] font-medium text-sky-300 group-hover:text-sky-200">
                        <span>Read article</span>
                        <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              !featured && (
                <div className="flex flex-col items-center justify-center rounded-[28px] border border-white/[0.08] bg-white/[0.025] px-6 py-20 text-center backdrop-blur-2xl">
                  <h3 className="text-xl font-medium tracking-[-0.015em] text-white">
                    No matching articles
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#8FA3B8]">
                    Try clearing your search or selecting All years.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedYear("All");
                      setQuery("");
                    }}
                    className="mt-6 rounded-full bg-white px-5 py-2 text-[13px] font-medium text-[#05070B]"
                  >
                    Show all articles
                  </button>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
