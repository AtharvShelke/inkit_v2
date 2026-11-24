"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { getSiteConfig } from "@/lib/cms";
import { RollingText } from "@/components/ui/KineticText";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const config = getSiteConfig();
  const reducedMotion = useReducedMotionPref();
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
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
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? "border-b border-white/[0.08] bg-[#04060B]/75 backdrop-blur-2xl saturate-150 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.8)]"
          : "bg-gradient-to-b from-[#030508]/80 via-[#030508]/30 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label="INK IT Solutions Home"
          className="flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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

        {/* Center: Clean editorial navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {config.navigation.primaryLinks.map((link) => {
            const active =
              link.href !== "/#methodology" &&
              (pathname === link.href || pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                data-cursor="OPEN"
                className={`relative py-1 text-[13px] tracking-[0.015em] transition-colors ${
                  active ? "text-white" : "text-[#B6C7DC] hover:text-white"
                }`}
              >
                <RollingText text={link.label} />
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-sky-400 to-teal-300"
                  />
                )}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle full site index"
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#92ACC9] transition-colors hover:border-sky-300/40 hover:text-white"
          >
            {menuOpen ? "Close" : "Index"}
          </button>
        </nav>

        {/* Right: Optical pill CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={config.navigation.cta.href}
            data-cursor="TALK"
            className="cta-outlined-glow hidden rounded-full px-5 py-2 text-[12.5px] font-medium tracking-[0.015em] text-[#F0F6FC] sm:inline-flex"
          >
            <RollingText text={config.navigation.cta.label} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white transition hover:border-white/30 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Site Index Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.outExpo }}
            className="border-t border-white/[0.08] bg-[#04070D]/92 backdrop-blur-2xl saturate-150"
          >
            <div className="mx-auto grid max-w-[1380px] gap-8 px-5 py-9 sm:px-8 md:grid-cols-3 lg:px-12">
              <div>
                <p className="mb-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892B2]">
                  Core Navigation
                </p>
                <ul className="space-y-2.5">
                  {config.navigation.primaryLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="text-base font-light text-white/90 transition-colors hover:text-sky-300"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892B2]">
                  Capabilities & Stories
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {config.navigation.secondaryLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="text-sm text-[#B7C8DD] transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between border-t border-white/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892B2]">
                    Headquarters
                  </p>
                  <p className="text-xs leading-relaxed text-[#A5BAD2]">
                    Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004
                  </p>
                  <p className="mt-1.5 text-xs text-sky-300">{config.email}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/enquiry"
                    onClick={() => setMenuOpen(false)}
                    className="cta-outlined-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white"
                  >
                    Start a Conversation <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
