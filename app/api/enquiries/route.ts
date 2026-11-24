import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ALLOWED_NEEDS = new Set([
  "SAP Implementation",
  "Migration",
  "Integration",
  "Support",
  "Customer Experience",
  "HR Transformation",
  "Enterprise Applications",
  "Other",
]);

// Simple in-memory IP rate limiter (sliding window: 5 submissions / 10 min)
const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions from your address. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot spam check: legitimate users never populate websiteUrl
    if (typeof body.websiteUrl === "string" && body.websiteUrl.trim().length > 0) {
      return NextResponse.json(
        { ok: true, referenceId: "INK-SPAM-IGNORED" },
        { status: 200 }
      );
    }

    const name = String(body.name || "").trim();
    const businessEmail = String(body.businessEmail || "").trim();
    const company = String(body.company || "").trim();
    const phone = String(body.phone || "").trim();
    const needs: string[] = Array.isArray(body.needs)
      ? body.needs.map(String).filter((n: string) => ALLOWED_NEEDS.has(n))
      : [];
    const description = String(body.description || "").trim();
    const requirements = String(body.requirements || "").trim();
    const timeline = String(body.timeline || "").trim();
    const extraInfo = String(body.extraInfo || "").trim();
    const contextTag = String(body.contextTag || "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (company.length < 2) errors.company = "Please enter your company or organisation name.";
    if (needs.length === 0) errors.needs = "Select at least one area of need.";
    if (description.length < 15) {
      errors.description = "Please provide a brief project description (at least 15 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }

    const referenceId = `INK-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const record = {
      referenceId,
      submittedAt: new Date().toISOString(),
      name,
      businessEmail,
      company,
      phone,
      needs,
      description,
      requirements,
      timeline,
      extraInfo,
      contextTag: contextTag || null,
    };

    // Persist locally as newline-delimited JSON
    const storeDir = path.join(process.cwd(), "data", "enquiries");
    await fs.mkdir(storeDir, { recursive: true });
    await fs.appendFile(
      path.join(storeDir, "submissions.ndjson"),
      JSON.stringify(record) + "\n",
      "utf8"
    );

    return NextResponse.json({ ok: true, referenceId, submittedAt: record.submittedAt }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process enquiry request. Please try again." },
      { status: 500 }
    );
  }
}
