import type { QuoteData, QuickQuoteData } from "@/lib/quote-schema";
import { isQuantityRange } from "@/lib/quote-schema";
import { getProductByKey } from "@/data/products";

type SheetPayload = {
  secret: string;
  timestamp: string;
  form: string;
  intent: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  grade: string;
  quantity: string;
  packing: string;
  message: string;
  consent: string;
};

function toPayload(data: QuoteData | QuickQuoteData, secret: string): SheetPayload {
  const productName = getProductByKey(data.product)?.name ?? "Other / not sure";
  const timestamp = new Date().toISOString();
  const consent = data.consent ? "Yes" : "No";

  if (data.variant === "quick") {
    return {
      secret,
      timestamp,
      form: "Quick quote (home)",
      intent: "quote",
      name: data.name,
      company: "",
      email: data.email,
      phone: "",
      country: "",
      product: productName,
      grade: "",
      quantity: "",
      packing: "",
      message: data.message || "",
      consent,
    };
  }

  return {
    secret,
    timestamp,
    form: "Full quote (contact)",
    intent: data.intent,
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone || "",
    country: data.country,
    product: productName,
    grade: data.grade || "",
    quantity: data.quantity ? (isQuantityRange(data.quantity) ? data.quantity : `${data.quantity} ${data.unit}`) : "",
    packing: data.packing || "",
    message: data.message || "",
    consent,
  };
}

/**
 * Apps Script /exec returns 302 → googleusercontent echo URL with the JSON body.
 * Following that redirect as GET (not re-POST) is required for Node fetch.
 */
async function postAppsScript(url: string, body: string): Promise<{ ok?: boolean; error?: string }> {
  const first = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body,
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });

  let text = await first.text().catch(() => "");

  if (first.status >= 300 && first.status < 400) {
    const location = first.headers.get("location");
    if (!location) throw new Error("Apps Script redirect missing Location header.");
    const second = await fetch(location, {
      method: "GET",
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    text = await second.text();
  }

  try {
    return JSON.parse(text) as { ok?: boolean; error?: string };
  } catch {
    throw new Error(`Apps Script returned non-JSON: ${text.slice(0, 200)}`);
  }
}

/** Append a quote row via the Apps Script web app bound to the Sheet. */
export async function appendQuoteToSheet(data: QuoteData | QuickQuoteData): Promise<{ saved: boolean; skipped: boolean }> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const secret = process.env.GOOGLE_SHEETS_SECRET?.trim();

  if (!url || !secret) {
    return { saved: false, skipped: true };
  }

  const parsed = await postAppsScript(url, JSON.stringify(toPayload(data, secret)));

  if (parsed.ok !== true) {
    throw new Error(parsed.error || "Apps Script did not confirm save.");
  }

  return { saved: true, skipped: false };
}
