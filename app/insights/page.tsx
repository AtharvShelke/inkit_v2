import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getInsights } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";

export const metadata: Metadata = {
  title: "Insights, Press Releases & Events",
  description:
    "Read INK IT Solutions' SAP articles, press releases, award announcements, ISO 27001 milestones, and global event highlights.",
  alternates: {
    canonical: "https://www.inkitsolutions.com.au/insights",
  },
};

export default function InsightsIndexPage() {
  const { blogs, pressReleases, events } = getInsights();

  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>INSIGHTS & MEDIA ARCHIVE</MonoLabel>
          <KineticText
            as="h1"
            mode="word"
            immediate
            gradientFromWord={2}
            text="Press Releases, Engineering Blogs & Global Events."
            className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#BED1E6]">
            {pressReleases.length} press releases, {blogs.length} technical articles, and {events.length} global milestones sourced directly from INK IT Solutions.
          </p>
        </div>
      </section>

      {/* Press Releases */}
      <section className="light-stone border-t border-[#0B1220]/10 py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel tone="light">PRESS RELEASES &amp; AWARDS</MonoLabel>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {pressReleases.map((item) => {
              const isExternal = item.newsType === "external" && item.externalUrl;
              return (
                <article
                  key={item.id}
                  id={item.slug}
                  className="editorial-card-light flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1976D2]">
                      {item.publishedDate} · {item.newsType.toUpperCase()}
                    </p>
                    <h2 className="mt-2.5 text-xl font-medium text-[#0B1220]">
                      {item.title}
                    </h2>
                    {item.excerpt && (
                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                  {isExternal && (
                    <a
                      href={item.externalUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#00A397] hover:underline"
                    >
                      Read Official Announcement
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles / Blogs */}
      <section className="light-canvas border-t border-[#0B1220]/10 py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel tone="light">THOUGHT LEADERSHIP &amp; GUIDES · {blogs.length} ARTICLES</MonoLabel>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <Link
                key={blog.slug}
                href={`/insights/${blog.slug}`}
                className="editorial-card-light group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                    <span>{blog.publishedDate}</span>
                    <span className="text-[#00A397]">{blog.category}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-medium leading-snug text-[#0B1220] group-hover:text-[#00A397]">
                    {blog.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                    {blog.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#00A397]">
                  Read Article <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events Archive */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <MonoLabel>EVENTS & COMMUNITY · {events.length} MILESTONES</MonoLabel>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {events.slice(0, 16).map((ev) => (
              <div
                key={ev.id}
                className="titanium-surface rounded-xl p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                  {ev.date}
                </p>
                <h3 className="mt-2 text-sm font-medium leading-snug text-white">
                  {ev.title}
                </h3>
                {ev.shortDescription && (
                  <p className="mt-2 line-clamp-2 text-xs text-[#9BB2CD]">
                    {ev.shortDescription}
                  </p>
                )}
                {ev.galleryImages.length > 0 && (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E89AA]">
                    {ev.galleryImages.length} event photos archived
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
