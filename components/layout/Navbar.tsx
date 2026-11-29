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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? "border-b border-white/[0.09] bg-[#050810]/78 backdrop-blur-2xl saturate-[180%] shadow-[0_14px_40px_-18px_rgba(0,0,0,0.85)]"
          : "bg-gradient-to-b from-[#030508]/85 via-[#030508]/35 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label="INK IT Solutions Home"
          className="flex items-center gap-3.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <Image
            src="/images/brand/inkit-white-logo.svg"
            alt="INK IT Solutions"
            width={136}
            height={36}
            priority
            className="h-7 w-auto sm:h-[30px]"
          />
          <span className="hidden border-l border-white/15 pl-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92ACC9] xl:inline-block">
            SAP Gold Partner
          </span>
        </Link>

        {/* Center: Apple-style Glass Pill Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl lg:flex"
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
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    active || isHighlighted
                      ? "text-white"
                      : "text-[#B8C9DF] hover:text-white"
                  }`}
                >
                  {(isHighlighted || (active && !hoveredNav && !activeDropdown)) && (
                    <motion.span
                      layoutId="apple-nav-pill"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/[0.12] bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    />
                  )}
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00A397] shadow-[0_0_8px_#00A397]" />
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
                  className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    isOpen || isHighlighted
                      ? "text-white"
                      : "text-[#B8C9DF] hover:text-white"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="apple-nav-pill"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/[0.12] bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    />
                  )}
                  <RollingText text={item.label} />
                  <ChevronDown
                    className={`h-3 w-3 text-[#8AA3C0] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180 text-sky-300" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && item.items && (
                    <motion.div
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 6, scale: 0.97, filter: "blur(4px)" }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                      exit={
                        reducedMotion
                          ? undefined
                          : { opacity: 0, y: 4, scale: 0.97, filter: "blur(4px)" }
                      }
                      transition={{ duration: 0.2, ease: MOTION_TOKENS.ease.smooth }}
                      className={`absolute left-0 top-full pt-2.5 ${
                        isOfferings ? "w-[440px]" : "w-56"
                      }`}
                    >
                      <div className="relative overflow-hidden rounded-[20px] border border-white/[0.12] bg-gradient-to-b from-[#0E1522]/94 to-[#070B13]/96 p-2 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl saturate-[180%]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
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
                                className={`group flex items-center justify-between rounded-xl px-3 py-2 text-[12.5px] tracking-[-0.01em] transition-all duration-200 active:scale-[0.98] ${
                                  subActive
                                    ? "bg-white/[0.09] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                                    : "text-[#C5D5E8] hover:bg-white/[0.06] hover:text-white"
                                }`}
                              >
                                <span className="truncate">{sub.label}</span>
                                <ArrowUpRight className="h-3 w-3 shrink-0 text-sky-300 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80" />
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
                              className={`group flex items-center justify-between rounded-xl px-3 py-2 text-[12px] font-medium tracking-[-0.01em] transition-all duration-200 active:scale-[0.98] ${
                                pathname === "/services"
                                  ? "bg-sky-400/15 text-white"
                                  : "text-sky-200 hover:bg-sky-400/[0.1] hover:text-white"
                              }`}
                            >
                              <span>Explore more services</span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300/80 group-hover:text-sky-200">
                                All 32
                                <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

        {/* Right: Primary Teal Pill CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={config.navigation.cta.href}
            data-cursor="TALK"
            className="hidden items-center gap-2 rounded-full bg-[#00A397] px-5 py-2 text-[12.5px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_24px_-8px_rgba(0,163,151,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-200 hover:bg-[#00B5A7] active:scale-[0.97] sm:inline-flex"
          >
            <RollingText text={config.navigation.cta.label} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white backdrop-blur-md transition hover:border-white/30 active:scale-[0.95] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Site Index Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.outExpo }}
            className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-white/[0.08] bg-[#04070D]/95 backdrop-blur-2xl saturate-150 lg:hidden"
          >
            <div className="mx-auto grid max-w-[1380px] gap-6 px-5 py-7 sm:grid-cols-2 sm:px-8">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center gap-2 text-base font-light text-white transition-colors hover:text-sky-300"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
                    </Link>
                  ) : (
                    <>
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892B2]">
                        {item.label}
                      </p>
                      <ul className="space-y-1.5">
                        {item.items?.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              onClick={() => setMenuOpen(false)}
                              className="text-sm text-[#B7C8DD] transition-colors hover:text-white"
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
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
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
                  className="cta-outlined-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white"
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
