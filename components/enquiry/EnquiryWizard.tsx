"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { getCaseStudyBySlug, getPackagedSolutionBySlug, getServiceBySlug } from "@/lib/cms";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

const NEED_OPTIONS = [
  "SAP Implementation",
  "Migration",
  "Integration",
  "Support",
  "Customer Experience",
  "HR Transformation",
  "Enterprise Applications",
  "Other",
] as const;

const TIMELINE_OPTIONS = [
  "Immediate (0–1 month)",
  "Near-term (1–3 months)",
  "Quarterly (3–6 months)",
  "Strategic planning (6+ months)",
];

const STEPS = [
  { id: 1, label: "Details" },
  { id: 2, label: "Need" },
  { id: 3, label: "Project" },
  { id: 4, label: "Review" },
];

export function EnquiryWizard() {
  const searchParams = useSearchParams();
  const reducedMotion = useReducedMotionPref();

  const initialPrefill = useMemo(() => {
    const svcSlug = searchParams.get("service");
    const solSlug = searchParams.get("solution");
    const csSlug = searchParams.get("caseStudy");
    const needParam = searchParams.get("need");

    if (svcSlug) {
      const svc = getServiceBySlug(svcSlug);
      if (svc) {
        const defaultNeed =
          svc.category === "Customer Experience"
            ? ["Customer Experience"]
            : svc.category === "People and Workforce"
              ? ["HR Transformation"]
              : ["SAP Implementation"];
        return {
          contextLabel: `Service Context: ${svc.name}`,
          requirements: `Interested in ${svc.name} (${svc.category})`,
          needs: defaultNeed,
        };
      }
    }
    if (solSlug) {
      const sol = getPackagedSolutionBySlug(solSlug);
      if (sol) {
        return {
          contextLabel: `Packaged Solution: ${sol.name}`,
          requirements: `Demo & scoping for ${sol.name} (${sol.timeline})`,
          needs: ["SAP Implementation"],
        };
      }
    }
    if (csSlug) {
      const cs = getCaseStudyBySlug(csSlug);
      if (cs) {
        return {
          contextLabel: `Reference Case Study: ${cs.client}`,
          requirements: `Exploring similar outcomes to ${cs.client} (${cs.category})`,
          needs: [] as string[],
        };
      }
    }
    if (needParam && NEED_OPTIONS.includes(needParam as (typeof NEED_OPTIONS)[number])) {
      return {
        contextLabel: "",
        requirements: "",
        needs: [needParam],
      };
    }
    return { contextLabel: "", requirements: "", needs: [] as string[] };
  }, [searchParams]);

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [needs, setNeeds] = useState<string[]>(() => initialPrefill.needs);
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState(() => initialPrefill.requirements);
  const [timeline, setTimeline] = useState("Near-term (1–3 months)");
  const [extraInfo, setExtraInfo] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // Honeypot
  const contextLabel = initialPrefill.contextLabel;
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleNeed = (option: string) => {
    setNeeds((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
    setErrors((e) => ({ ...e, needs: "" }));
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (name.trim().length < 2) nextErrors.name = "Please enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
        nextErrors.businessEmail = "Please enter a valid business email.";
      }
      if (company.trim().length < 2) nextErrors.company = "Please enter your company name.";
    }
    if (targetStep === 2) {
      if (needs.length === 0) nextErrors.needs = "Select at least one focus area.";
    }
    if (targetStep === 3) {
      if (description.trim().length < 15) {
        nextErrors.description = "Please describe your goals or landscape (at least 15 characters).";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          businessEmail,
          company,
          phone,
          needs,
          description,
          requirements,
          timeline,
          extraInfo,
          websiteUrl,
          contextTag: contextLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Submission failed. Please verify your details.");
        if (data.errors) setErrors(data.errors);
        return;
      }
      setReferenceId(data.referenceId);
    } catch {
      setServerError("Network error while submitting your enquiry. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div className="titanium-surface rounded-2xl border-teal-300/35 p-8 sm:p-10">
        <div className="flex items-center gap-3 text-teal-300">
          <CheckCircle2 className="h-6 w-6" />
          <span className="font-mono text-xs uppercase tracking-[0.2em]">
            ENQUIRY CONFIRMED
          </span>
        </div>
        <h2 className="mt-4 text-3xl font-light text-white">
          Thank you, {name}. Your consultation request is logged.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B6CAE0]">
          Our regional SAP & enterprise architecture desk has received your brief for{" "}
          <span className="text-white">{company}</span> and will respond via{" "}
          <span className="text-sky-300">{businessEmail}</span>.
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#04070D]/60 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A94B5]">
            REFERENCE ID
          </p>
          <p className="mt-1 font-mono text-lg text-sky-300">{referenceId}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setReferenceId(null);
            setStep(1);
            setDescription("");
          }}
          className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9BB4D0] hover:text-white"
        >
          Submit another enquiry →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="titanium-surface rounded-2xl p-6 sm:p-10"
    >
      {/* Pre-filled Context Banner */}
      {contextLabel && (
        <div className="mb-6 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-200">
          {contextLabel}
        </div>
      )}

      {/* Progress Stepper */}
      <div className="mb-8">
        <div className="grid grid-cols-4 gap-2.5">
          {STEPS.map((s) => {
            const active = step === s.id;
            const complete = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id < step) setStep(s.id);
                }}
                disabled={s.id > step}
                className="text-left focus-visible:outline-none"
              >
                <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      complete || active
                        ? "bg-gradient-to-r from-sky-400 to-teal-300"
                        : "bg-transparent"
                    }`}
                    style={{ width: complete || active ? "100%" : "0%" }}
                  />
                </div>
                <p
                  className={`mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                    active
                      ? "text-sky-300"
                      : complete
                        ? "text-teal-300"
                        : "text-[#6D85A3]"
                  }`}
                >
                  0{s.id} · {s.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Honeypot field (hidden from assistive tech & users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteUrl">Website</label>
        <input
          id="websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: MOTION_TOKENS.durations.fast, ease: MOTION_TOKENS.ease.outExpo }}
        >
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-light text-white">Your Contact Details</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-name" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((er) => ({ ...er, name: "" }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Alex Morgan"
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="enq-email" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Business Email *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={businessEmail}
                    onChange={(e) => {
                      setBusinessEmail(e.target.value);
                      setErrors((er) => ({ ...er, businessEmail: "" }));
                    }}
                    aria-invalid={Boolean(errors.businessEmail)}
                    placeholder="alex@enterprise.com.au"
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.businessEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="enq-company" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Company / Organisation *
                  </label>
                  <input
                    id="enq-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      setErrors((er) => ({ ...er, company: "" }));
                    }}
                    aria-invalid={Boolean(errors.company)}
                    placeholder="Enterprise Group Pty Ltd"
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.company && <p className="mt-1.5 text-xs text-rose-400">{errors.company}</p>}
                </div>

                <div>
                  <label htmlFor="enq-phone" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Phone (Optional)
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 000 000"
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-light text-white">What Are You Looking To Achieve?</h2>
              <p className="text-sm text-[#98B0CB]">Select all areas relevant to your transformation.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {NEED_OPTIONS.map((option) => {
                  const selected = needs.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleNeed(option)}
                      aria-pressed={selected}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                        selected
                          ? "border-sky-300/65 bg-sky-400/15 text-white shadow-[0_0_24px_-10px_rgba(56,189,248,0.45)]"
                          : "border-white/12 bg-[#04070D]/55 text-[#A9BED6] hover:border-white/28 hover:text-white"
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full border transition ${
                          selected ? "border-sky-300 bg-sky-300 shadow-[0_0_8px_#38bdf8]" : "border-white/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              {errors.needs && <p className="text-xs text-rose-400">{errors.needs}</p>}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-light text-white">Project Scope & Timeline</h2>

              <div>
                <label htmlFor="enq-desc" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                  Project Description *
                </label>
                <textarea
                  id="enq-desc"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setErrors((er) => ({ ...er, description: "" }));
                  }}
                  aria-invalid={Boolean(errors.description)}
                  placeholder="Share your current SAP/Oracle landscape, key challenges, and business objectives..."
                  className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.description}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-req" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Specific Modules / Requirements
                  </label>
                  <input
                    id="enq-req"
                    type="text"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="e.g., S/4HANA Public Cloud, SuccessFactors EC, BTP"
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="enq-timeline" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                    Target Timeline
                  </label>
                  <select
                    id="enq-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t} className="bg-[#070B13] text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-extra" className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                  Additional Information (Optional)
                </label>
                <input
                  id="enq-extra"
                  type="text"
                  value={extraInfo}
                  onChange={(e) => setExtraInfo(e.target.value)}
                  placeholder="Preferred region, legal entities, or compliance notes"
                  className="apple-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-light text-white">Review & Submit</h2>
              <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#04070D]/60 px-5">
                <div className="py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A94B5]">CONTACT</p>
                  <p className="mt-1 text-sm text-white">
                    {name} · {businessEmail} · {company} {phone ? `· ${phone}` : ""}
                  </p>
                </div>
                <div className="py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A94B5]">FOCUS AREAS</p>
                  <p className="mt-1 text-sm text-sky-200">{needs.join(", ")}</p>
                </div>
                <div className="py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A94B5]">TIMELINE & DESCRIPTION</p>
                  <p className="mt-1 text-xs text-teal-200">{timeline}</p>
                  <p className="mt-1.5 text-sm text-[#BFD1E6]">{description}</p>
                  {requirements && <p className="mt-1 text-xs text-[#8FA8C4]">Modules: {requirements}</p>}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#89A2BF]">
                <ShieldCheck className="h-4 w-4 text-teal-300" />
                <span>Protected under ISO/IEC 27001:2022 & Australian Privacy Principles.</span>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {serverError && (
        <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {serverError}
        </div>
      )}

      {/* Navigation Controls */}
      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#9BB4D0] transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E89AA]">
            STEP 01 OF 04
          </span>
        )}

        {step < 4 ? (
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-6 py-2.5 text-xs font-medium text-[#05070B] shadow-[0_8px_24px_-8px_rgba(245,247,250,0.4)] transition hover:bg-white active:scale-[0.98]"
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-6 py-2.5 text-xs font-medium text-[#05070B] shadow-[0_8px_24px_-8px_rgba(245,247,250,0.4)] transition hover:bg-white active:scale-[0.98] disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Enquiry"}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}
