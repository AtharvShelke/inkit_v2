"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getCaseStudies } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CaseStudiesSection() {
  const all = getCaseStudies();
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(all.map((c) => c.category)))],
    [all]
  );
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? all
        : all.filter((c) => c.category === selectedCategory);
    return list.slice(0, 5);
  }, [all, selectedCategory]);

  const featured = filtered[0];
  const secondary = filtered.slice(1);

  return (
    <section
      data-chapter="5"
      className="relative overflow-x-clip border-t border-white/[0.08] bg-[#080D17] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(25,118,210,0.12),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Rail */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 lg:flex-row lg:items-end">
          <div>
            <MonoLabel>05 · VERIFIED CLIENT OUTCOMES</MonoLabel>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.1rem,4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.035em] text-white">
              Enterprise transformations{" "}
              <span className="font-normal text-[#5EEAD4]">delivered at scale.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
                    active
                      ? "bg-[#00A397] text-white shadow-[0_6px_18px_-6px_rgba(0,163,151,0.6)]"
                      : "border border-white/12 bg-white/[0.03] text-[#9BB2CD] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <MagneticButton variant="outlined" href="/case-study" cursorLabel="ALL">
              All Case Studies
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Featured Hero Case Study — Asymmetric 12-Col Editorial Split */}
        {featured && (
          <Link
            href={`/case-study/${featured.slug}`}
            data-cursor="READ"
            className="group mt-10 grid overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0D1422] transition-all duration-300 hover:border-[#00A397]/45 lg:grid-cols-12"
          >
            <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px] lg:col-span-7">
              <Image
                src={featured.mainImage || featured.thumbnailImage}
                alt={`${featured.client} — ${featured.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1422] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0D1422]/85"
              />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-[#05080F]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4] backdrop-blur-md">
                  Featured Case Study
                </span>
                <span className="rounded-full border border-white/15 bg-[#05080F]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7E4F3] backdrop-blur-md">
                  {featured.region}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8DA7C4]">
                  {featured.category} · {featured.industry}
                </p>
                <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] font-light leading-[1.16] tracking-[-0.025em] text-white group-hover:text-[#5EEAD4] transition-colors">
                  {featured.client}: {featured.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-[14.5px] leading-[1.68] text-[#B8CCE1]">
                  {featured.overview}
                </p>

                {featured.outcomes.length > 0 && (
                  <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                      Verified Outcomes
                    </p>
                    {featured.outcomes.slice(0, 2).map((o) => (
                      <div key={o} className="flex items-start gap-2 text-[13px] text-[#E2EEF9]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A397]" />
                        <span>{o}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {featured.modulesDeployed.slice(0, 3).map((m) => (
                    <span
                      key={m}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] text-[#A8C1DF]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white group-hover:text-[#5EEAD4]">
                  Read Story
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Secondary Curated Portfolio Grid */}
        {secondary.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {secondary.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-study/${cs.slug}`}
                data-cursor="READ"
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1422]/85 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A397]/45"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={cs.thumbnailImage || cs.mainImage}
                      alt={`${cs.client} — ${cs.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D1422] via-[#0D1422]/20 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-[#05080F]/80 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#B8CCE1] backdrop-blur-md">
                      {cs.region}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                      {cs.industry}
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-[16px] font-medium leading-snug tracking-[-0.015em] text-white group-hover:text-[#5EEAD4] transition-colors">
                      {cs.client} — {cs.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#95AECB]">
                      {cs.overview}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3.5">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#8DA7C4]">
                    {cs.category}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8DA7C4] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5EEAD4]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
