import { NextResponse, type NextRequest } from "next/server";
import {
  HONEYPOT_FIELD,
  isQuantityRange,
  quickQuoteSchema,
  quoteSchema,
  type QuoteResponse,
} from "@/lib/quote-schema";
import { getProductByKey } from "@/data/products";
import { appendQuoteToSheet } from "@/lib/google-sheets";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort, per-instance limiter. Use a shared store (e.g. Upstash/Redis) if deployed across many instances.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function json(body: QuoteResponse, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

const UNAVAILABLE =
  "Sorry, the quote form is temporarily unavailable and your request was not sent. Please email contact@nofal.in or call +91 96211 70133.";

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }
  if (!payload || typeof payload !== "object") return json({ ok: false, message: "Invalid request." }, 400);

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  const trap = (payload as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return json({ ok: true, message: "Thank you. Your request has been sent." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, message: "Too many requests. Please wait a few minutes and try again." }, 429);
  }

  const variant = (payload as Record<string, unknown>).variant;
  const parsed = variant === "quick" ? quickQuoteSchema.safeParse(payload) : quoteSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json({ ok: false, message: "Please fix the highlighted fields and send again.", fieldErrors }, 422);
  }

  const data = parsed.data;
  const productName = getProductByKey(data.product)?.name ?? "Other / not sure";
  const rows: [string, string][] =
    data.variant === "quick"
      ? [
          ["Form", "Quick quote (home page)"],
          ["Name", data.name],
          ["Work email", data.email],
          ["Product", productName],
          ["Message", data.message || "—"],
        ]
      : [
          ["Request", data.intent === "datasheet" ? "Datasheet request" : "Quote request"],
          ["Name", data.name],
          ["Company", data.company],
          ["Work email", data.email],
          ["Phone", data.phone || "—"],
          ["Country", data.country],
          ["Product", productName],
          ["Grade", data.grade || "—"],
          [
            "Quantity",
            data.quantity ? (isQuantityRange(data.quantity) ? data.quantity : `${data.quantity} ${data.unit}`) : "—",
          ],
          ["Packing preference", data.packing || "—"],
          ["Message", data.message || "—"],
        ];

  // Primary: save to Google Sheets
  let sheetSaved = false;
  try {
    const sheet = await appendQuoteToSheet(data);
    sheetSaved = sheet.saved;

    if (sheet.skipped) {
      if (process.env.NODE_ENV !== "production") {
        console.log(
          `\n[DEV MODE] Quote request received. Apps Script NOT configured (set GOOGLE_APPS_SCRIPT_URL + GOOGLE_SHEETS_SECRET).\n${rows.map(([l, v]) => `${l}: ${v}`).join("\n")}\n`,
        );
      } else {
        console.error("[quote] Apps Script webhook is not configured in production. Request was NOT saved.");
        return json({ ok: false, message: UNAVAILABLE }, 503);
      }
    }
  } catch (error) {
    console.error("[quote] Failed to write via Apps Script:", error);
    if (process.env.NODE_ENV === "production") {
      return json({ ok: false, message: UNAVAILABLE }, 502);
    }
    console.log("[DEV MODE] Continuing without Sheets save.");
  }

  // Optional: also email via Resend when configured
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL || "contact@nofal.in";

  if (apiKey && from) {
    const who = data.variant === "full" ? data.company : data.name;
    const subject = oneLine(
      `${data.variant === "full" && data.intent === "datasheet" ? "Datasheet request" : "Quote request"}: ${productName} — ${who}`,
    );
    const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
    const html = `<table cellpadding="8" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
      .map(
        ([label, value]) =>
          `<tr><td style="vertical-align:top;font-weight:bold;white-space:nowrap;border-bottom:1px solid #eee">${escapeHtml(label)}</td><td style="white-space:pre-wrap;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`,
      )
      .join("")}</table>`;

    try {
      const response = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: to.split(",").map((address) => address.trim()).filter(Boolean),
          reply_to: data.email,
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      });
      if (!response.ok) {
        console.error(`[quote] Resend responded ${response.status}: ${await response.text().catch(() => "")}`);
      }
    } catch (error) {
      console.error("[quote] Failed to reach Resend:", error);
    }
  }

  if (!sheetSaved && process.env.NODE_ENV !== "production") {
    return json({
      ok: true,
      devMode: true,
      message: "Dev mode: request logged to the server console. Add GOOGLE_APPS_SCRIPT_URL + GOOGLE_SHEETS_SECRET to save to the Sheet.",
    });
  }

  return json({ ok: true, message: "Thank you. Your request has been sent. Our team will get back to you." });
}
