"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { ServiceFaq } from "@/lib/cms";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface ServiceFaqAccordionProps {
  faqs: ServiceFaq[];
}

export function ServiceFaqAccordion({ faqs }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotionPref();

  return (
    <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#070B13]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `service-faq-panel-${idx}`;
        const buttonId = `service-faq-trigger-${idx}`;

        return (
          <div
            key={`${faq.question}-${idx}`}
            className={`transition-colors duration-300 ${
              isOpen ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-start justify-between gap-5 px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400/70 sm:px-7 sm:py-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] tabular-nums text-[#6C809A] transition-colors group-hover:text-sky-300/80">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-base font-normal tracking-[-0.01em] transition-colors sm:text-[17px] ${
                    isOpen ? "text-white" : "text-[#DCE8F6] group-hover:text-white"
                  }`}
                >
                  {faq.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-sky-400/40 bg-sky-400/15 text-sky-300"
                    : "border-white/10 bg-white/[0.03] text-[#8FA8C6] group-hover:border-white/20 group-hover:text-white"
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{
                    duration: MOTION_TOKENS.durations.fast,
                    ease: MOTION_TOKENS.ease.smooth,
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pl-14 pr-12 sm:px-7 sm:pb-7 sm:pl-16">
                    <p className="max-w-3xl text-sm leading-[1.75] text-[#AFC4DC] sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
