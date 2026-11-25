"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Search, X } from "lucide-react";
import type { EcosystemCategory } from "@/lib/cms";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";
import { MagneticButton } from "@/components/ui/MagneticButton";

export interface ServiceCardItem {
  slug: string;
  name: string;
  shortSummary: string;
  category: EcosystemCategory;
  vendor: string;
  capabilities: string[];
}

interface ServicesCatalogProps {
  services: ServiceCardItem[];
  categories: EcosystemCategory[];
  categoryDescriptions: Record<EcosystemCategory, string>;
}

type VendorFilter = "All" | "SAP" | "Oracle" | "INK IT";

const VENDOR_FILTERS: VendorFilter[] = ["All", "SAP", "Oracle", "INK IT"];

const SHORT_PILLAR_LABELS: Record<EcosystemCategory, string> = {
  "Customer Experience": "Customer Experience",
  "Enterprise Management": "Enterprise ERP",
  "People and Workforce": "People & HR",
  "Procurement and Supply Chain": "Supply Chain",
  "Data, AI and Integration": "Data & AI",
};

function matchesVendor(serviceVendor: string, filter: VendorFilter): boolean {
  if (filter === "All") return true;
  return serviceVendor.toLowerCase().includes(filter.toLowerCase());
}

function AppleServiceCard({ svc }: { svc: ServiceCardItem }) {
  return (
    <Link
      href={`/services/${svc.slug}`}
      data-cursor="OPEN"
      className="group relative flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-gradient-to-b from-white/[0.055] to-white/[0.02] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_-28px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/[0.18] hover:from-white/[0.08] hover:to-white/[0.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_60px_-24px_rgba(0,0,0,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:p-8"
    >
      <div>
        <p className="text-[12px] font-medium tracking-[0.01em] text-[#8E9FB4]">
          {svc.vendor}
        </p>

        <h3 className="mt-2.5 text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-white">
          {svc.name}
        </h3>

        <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.6] text-[#9DB0C4]">
          {svc.shortSummary}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
        <span className="truncate text-[12.5px] text-[#7E92A8]">
          {svc.capabilities.slice(0, 2).join(" · ")}
        </span>

        <span className="inline-flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-sky-300 transition-colors group-hover:text-sky-200">
          <span>Learn more</span>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function ServicesCatalog({
  services,
  categories,
  categoryDescriptions,
}: ServicesCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    EcosystemCategory | "All"
  >("All");
  const [selectedVendor, setSelectedVendor] = useState<VendorFilter>("All");
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotionPref();

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((svc) => {
      if (selectedCategory !== "All" && svc.category !== selectedCategory) {
        return false;
      }
      if (!matchesVendor(svc.vendor, selectedVendor)) {
        return false;
      }
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.shortSummary.toLowerCase().includes(q) ||
        svc.vendor.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, selectedVendor, services]);

  const isFiltered =
    selectedCategory !== "All" ||
    selectedVendor !== "All" ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedVendor("All");
    setQuery("");
  };

  return (
    <section className="pb-28 sm:pb-36">
      {/* Apple Frosted Segmented Control & Search Bar */}
      <div className="sticky top-[74px] z-30 border-b border-white/[0.06] bg-[#030508]/75 backdrop-blur-2xl">
        <div className="mx-auto max-w-[1280px] px-6 py-3.5 sm:px-10 lg:px-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* macOS / iOS Segmented Pill Control */}
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.035] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "All"}
                onClick={() => setSelectedCategory("All")}
                className={`relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  selectedCategory === "All"
                    ? "text-white"
                    : "text-[#8C9FB5] hover:text-white"
                }`}
              >
                {selectedCategory === "All" && (
                  <motion.span
                    layoutId="apple-services-segment"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : MOTION_TOKENS.ease.appleSpring
                    }
                    className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(0,0,0,0.3)]"
                  />
                )}
                <span className="relative z-10">All</span>
              </button>

              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      active ? "text-white" : "text-[#8C9FB5] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="apple-services-segment"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : MOTION_TOKENS.ease.appleSpring
                        }
                        className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(0,0,0,0.3)]"
                      />
                    )}
                    <span className="relative z-10">
                      {SHORT_PILLAR_LABELS[cat]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Vendor Segmented Toggle + Spotlight Search */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Filter by platform"
                className="flex items-center rounded-full border border-white/[0.08] bg-white/[0.035] p-1"
              >
                {VENDOR_FILTERS.map((vendor) => {
                  const active = selectedVendor === vendor;
                  return (
                    <button
                      key={vendor}
                      type="button"
                      onClick={() => setSelectedVendor(vendor)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all duration-200 ${
                        active
                          ? "bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                          : "text-[#8C9FB5] hover:text-white"
                      }`}
                    >
                      {vendor}
                    </button>
                  );
                })}
              </div>

              <div className="relative flex-1 sm:w-56 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8FA6]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services"
                  aria-label="Search services"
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
      </div>

      {/* Main Content */}
      <div className="mx-auto mt-16 max-w-[1280px] px-6 sm:mt-20 sm:px-10 lg:px-12">
        <AnimatePresence mode="wait">
          {!isFiltered ? (
            <motion.div
              key="apple-all-pillars"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: MOTION_TOKENS.ease.smooth }}
              className="space-y-24 sm:space-y-28"
            >
              {categories.map((category) => {
                const list = services.filter((s) => s.category === category);
                return (
                  <div key={category} className="space-y-9">
                    <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end">
                      <div>
                        <h2 className="text-3xl font-medium tracking-[-0.028em] text-white sm:text-[38px]">
                          {category}
                        </h2>
                        <p className="mt-2.5 max-w-2xl text-[15.5px] leading-[1.6] text-[#97ABC0]">
                          {categoryDescriptions[category]}
                        </p>
                      </div>
                      <span className="shrink-0 text-[13px] font-medium text-[#7C91A8] tabular-nums">
                        {list.length} {list.length === 1 ? "service" : "services"}
                      </span>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {list.map((svc) => (
                        <AppleServiceCard key={svc.slug} svc={svc} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`apple-filtered-${selectedCategory}-${selectedVendor}-${query}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.smooth }}
              className="space-y-9"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                    {selectedCategory === "All"
                      ? `${filteredServices.length} ${
                          filteredServices.length === 1 ? "service" : "services"
                        }`
                      : selectedCategory}
                  </h2>
                  {selectedCategory !== "All" && (
                    <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-[#97ABC0]">
                      {categoryDescriptions[selectedCategory]}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-[13px] font-medium text-[#C8D6E6] transition-colors hover:bg-white/[0.09] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {filteredServices.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredServices.map((svc) => (
                    <AppleServiceCard key={svc.slug} svc={svc} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-[28px] border border-white/[0.08] bg-white/[0.025] px-6 py-20 text-center backdrop-blur-2xl">
                  <h3 className="text-xl font-medium tracking-[-0.015em] text-white">
                    No matching services
                  </h3>
                  <p className="mt-2 max-w-md text-[14.5px] text-[#8FA3B8]">
                    Try a different keyword or reset your filters to browse all{" "}
                    {services.length} enterprise services.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 rounded-full bg-white px-5 py-2 text-[13px] font-medium text-[#05070B] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Show all services
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Apple-style Closing Callout */}
        <div className="relative mt-28 overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-[-0.028em] text-white sm:text-[38px]">
              Built around your enterprise roadmap.
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-[#9DB0C4]">
              Speak with our certified SAP and Oracle architects to benchmark your
              landscape and scope a fixed-timeline implementation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton variant="primary" href="/enquiry" cursorLabel="TALK">
                Book Architecture Call
              </MagneticButton>
              <MagneticButton
                variant="outlined"
                href="/solutions"
                cursorLabel="VIEW"
              >
                <span>Explore Packaged Solutions</span>
                <ChevronRight className="h-4 w-4 opacity-75" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
