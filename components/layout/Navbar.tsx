"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { getSiteConfig } from "@/lib/cms";
import { RollingText } from "@/components/ui/KineticText";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  items?: NavSubItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Our offerings",
    items: [
      { label: "ERP and Finance", href: "/services/sap-s-4-hana" },
      { label: "People and HR", href: "/services/successfactors" },
      { label: "Customer Experience", href: "/services/sap-sales-service-cloud" },
      { label: "Data and Analytics", href: "/services/sap-bdc" },
      { label: "Technology Platform", href: "/services/sap-btp-service" },
      { label: "Business Transformation", href: "/services/rise-with-sap" },
      { label: "Supply Chain Management", href: "/services/sap-ibp" },
      { label: "Spend Management", href: "/services/sap-ariba-service" },
      { label: "Artificial Intelligence", href: "/services/sap-joule-service" },
      { label: "INK IT Accelerators", href: "/solutions" },
    ],
  },
  {
    label: "Media",
    items: [
      { label: "Life at INK IT", href: "/gallery" },
      { label: "Blogs", href: "/blogs" },
      { label: "News", href: "/insights" },
      { label: "Case Studies", href: "/case-study" },
    ],
  },
  {
    label: "Our story",
    items: [
      { label: "About us", href: "/about-us" },
      { label: "Meet the team", href: "/about-us#team" },
    ],
  },
  {
    label: "CoE",
    items: [{ label: "GCC", href: "/gcc" }],
  },
  {
    label: "Careers",
    href: "/careers",
  },
  {
    label: "Contact",
    href: "/contact-us",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const config = getSiteConfig();
  const reducedMotion = useReducedMotionPref();
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuOpen = openAtPath === pathname;

  const setMenuOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    setOpenAtPath((prevOpenPath) => {
      const wasOpen = prevOpenPath === pathname;
      const next = typeof updater === "function" ? updater(wasOpen) : updater;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !activeDropdown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAtPath(null);
        setActiveDropdown(null);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [activeDropdown, menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? "border-b border-white/[0.09] bg-[#07090A]/86 backdrop-blur-xl shadow-[0_14px_36px_-18px_rgba(0,0,0,0.85)]"
          : "border-b border-transparent bg-gradient-to-b from-[#07090A]/90 via-[#07090A]/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label="INK IT Solutions Home"
          className="flex items-center gap-3.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A397]"
        >
          <Image
            src="/images/brand/inkit-white-logo.svg"
            alt="INK IT Solutions"
            width={136}
            height={36}
            priority
            className="h-7 w-auto sm:h-[28px]"
          />
          <span className="hidden border-l border-white/[0.12] pl-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0AAA7] xl:inline-block">
            SAP Gold Partner
          </span>
        </Link>

        {/* Center: Linear-Precision Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-0.5 rounded-[10px] border border-white/[0.08] bg-[#101516]/85 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted =
              hoveredNav === item.label || activeDropdown === item.label;

            if (item.href) {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  data-cursor="OPEN"
                  onMouseEnter={() => setHoveredNav(item.label)}
                  className={`relative inline-flex items-center gap-1.5 rounded-[7px] px-3.5 py-1.5 text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    active || isHighlighted
                      ? "text-[#F3F6F5]"
                      : "text-[#A0AAA7] hover:text-[#F3F6F5]"
                  }`}
                >
                  {(isHighlighted || (active && !hoveredNav && !activeDropdown)) && (
                    <motion.span
                      layoutId="apple-nav-pill"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-[7px] border border-white/[0.1] bg-[#1A2223] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    />
                  )}
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00A397]" />
                  )}
                  <RollingText text={item.label} />
                </Link>
              );
            }

            const isOpen = activeDropdown === item.label;
            const isOfferings = item.label === "Our offerings";

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  setHoveredNav(item.label);
                  setActiveDropdown(item.label);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className={`relative inline-flex items-center gap-1 rounded-[7px] px-3.5 py-1.5 text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    isOpen || isHighlighted
                      ? "text-[#F3F6F5]"
                      : "text-[#A0AAA7] hover:text-[#F3F6F5]"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="apple-nav-pill"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-[7px] border border-white/[0.1] bg-[#1A2223] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    />
                  )}
                  <RollingText text={item.label} />
                  <ChevronDown
                    className={`h-3 w-3 text-[#697571] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180 text-[#00A397]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && item.items && (
                    <motion.div
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 6, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reducedMotion
                          ? undefined
                          : { opacity: 0, y: 4, scale: 0.98 }
                      }
                      transition={{ duration: 0.18, ease: MOTION_TOKENS.ease.smooth }}
                      className={`absolute left-0 top-full pt-2 ${
                        isOfferings ? "w-[440px]" : "w-56"
                      }`}
                    >
                      <div className="relative overflow-hidden rounded-[14px] border border-white/[0.1] bg-[#0A0D0E]/96 p-2 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
                        <div
                          className={
                            isOfferings
                              ? "grid grid-cols-2 gap-1"
                              : "flex flex-col gap-0.5"
                          }
                        >
                          {item.items.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className={`group flex items-center justify-between rounded-[8px] px-3 py-2 text-[12.5px] tracking-[-0.01em] transition-all duration-150 ${
                                  subActive
                                    ? "bg-[#151B1C] font-medium text-[#F3F6F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                                    : "text-[#A0AAA7] hover:bg-[#151B1C] hover:text-[#F3F6F5]"
                                }`}
                              >
                                <span className="truncate">{sub.label}</span>
                                <ArrowUpRight className="h-3 w-3 shrink-0 text-[#00A397] opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                              </Link>
                            );
                          })}
                        </div>

                        {isOfferings && (
                          <div className="mt-2 border-t border-white/[0.08] pt-1.5">
                            <Link
                              href="/services"
                              onClick={() => setActiveDropdown(null)}
                              data-cursor="OPEN"
                              className={`group flex items-center justify-between rounded-[8px] px-3 py-2 text-[12px] font-medium tracking-[-0.01em] transition-all duration-150 ${
                                pathname === "/services"
                                  ? "bg-[#00A397]/15 text-[#F3F6F5]"
                                  : "text-[#00A397] hover:bg-[#00A397]/10 hover:text-[#2DD4BF]"
                              }`}
                            >
                              <span>Explore more services</span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00A397]">
                                All 32
                                <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </span>
                            </Link>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Primary Teal CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={config.navigation.cta.href}
            data-cursor="TALK"
            className="hidden items-center gap-2 rounded-[9px] bg-[#00A397] px-4 py-2 text-[12.5px] font-medium tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:bg-[#00B5A7] active:scale-[0.98] sm:inline-flex"
          >
            <RollingText text={config.navigation.cta.label} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/[0.12] bg-[#101516] text-[#F3F6F5] transition hover:border-[#00A397]/50 active:scale-[0.96] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Precision Scroll Progress Hairline */}
      {scrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-white/[0.04]"
        >
          <div
            className="h-full bg-[#00A397] transition-[width] duration-75 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      )}

      {/* Mobile / Tablet Site Index Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.outExpo }}
            className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-white/[0.08] bg-[#07090A]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-[1380px] gap-6 px-5 py-7 sm:grid-cols-2 sm:px-8">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center gap-2 text-base font-medium text-[#F3F6F5] transition-colors hover:text-[#00A397]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#00A397]" />
                    </Link>
                  ) : (
                    <>
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#697571]">
                        {item.label}
                      </p>
                      <ul className="space-y-1.5">
                        {item.items?.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              onClick={() => setMenuOpen(false)}
                              className="text-sm text-[#A0AAA7] transition-colors hover:text-[#F3F6F5]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                        {item.label === "Our offerings" && (
                          <li className="pt-1">
                            <Link
                              href="/services"
                              onClick={() => setMenuOpen(false)}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00A397] transition-colors hover:text-[#2DD4BF]"
                            >
                              Explore more services
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </li>
                        )}
                      </ul>
                    </>
                  )}
                </div>
              ))}

              <div className="border-t border-white/10 pt-5 sm:col-span-2">
                <Link
                  href="/enquiry"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-[9px] bg-[#00A397] px-5 py-2.5 text-xs font-medium text-white"
                >
                  Start a Conversation <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
