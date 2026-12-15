import { z } from "zod";

export const PRODUCT_VALUES = ["femo", "fesimg", "normesh", "other"] as const;
export const UNIT_VALUES = ["kg", "MT"] as const;
export const INTENT_VALUES = ["quote", "datasheet"] as const;
export const HONEYPOT_FIELD = "website";
export const MOQ_KG = 100;

/** Quote form quantity ranges (MOQ 100 kg). Stored as the label string. */
export const QUANTITY_RANGES = [
  { value: "100 – 500 kg", label: "100 – 500 kg" },
  { value: "500 kg – 1 MT", label: "500 kg – 1 MT" },
  { value: "1 – 5 MT", label: "1 – 5 MT" },
  { value: "5 – 10 MT", label: "5 – 10 MT" },
  { value: "10 MT and above", label: "10 MT and above" },
] as const;

export const QUANTITY_RANGE_VALUES = QUANTITY_RANGES.map((row) => row.value);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{6,25}$/;

const name = z.string().trim().min(2, "Enter your full name.").max(100, "Keep the name under 100 characters.");
const email = z
  .string()
  .trim()
  .min(1, "Enter your work email.")
  .max(200, "Keep the email under 200 characters.")
  .regex(EMAIL_RE, "Enter a valid email address, for example name@company.com.");
const product = z.enum(PRODUCT_VALUES, { message: "Choose a product." });
const message = z.string().trim().max(2000, "Keep the message under 2,000 characters.");
const honeypot = z.string().optional();
const consent = z.boolean().refine((value) => value === true, {
  message: "Please accept the privacy policy to continue.",
});

export const quoteSchema = z
  .object({
    variant: z.literal("full"),
    intent: z.enum(INTENT_VALUES),
    name,
    company: z.string().trim().min(2, "Enter your company name.").max(150, "Keep the company name under 150 characters."),
    email,
    phone: z
      .string()
      .trim()
      .max(25, "Enter a shorter phone number.")
      .refine((value) => value === "" || PHONE_RE.test(value), "Enter a valid phone number, for example +91 98765 43210."),
    country: z.string().trim().min(2, "Enter your country.").max(80, "Keep the country under 80 characters."),
    product,
    grade: z.string().trim().max(80, "Keep the grade under 80 characters."),
    quantity: z.string().trim().max(40, "Enter a shorter quantity."),
    unit: z.enum(UNIT_VALUES),
    packing: z.string().trim().max(60),
    message,
    consent,
    [HONEYPOT_FIELD]: honeypot,
  })
  .superRefine((data, ctx) => {
    if (data.quantity === "") {
      if (data.intent === "quote") {
        ctx.addIssue({
          code: "custom",
          path: ["quantity"],
          message: "Choose a quantity range, or enter an exact amount.",
        });
      }
      return;
    }
    if ((QUANTITY_RANGE_VALUES as readonly string[]).includes(data.quantity)) return;

    const value = Number(data.quantity.replace(/,/g, ""));
    if (!Number.isFinite(value) || value <= 0) {
      ctx.addIssue({ code: "custom", path: ["quantity"], message: "Enter the quantity as a number." });
      return;
    }
    const kg = data.unit === "MT" ? value * 1000 : value;
    if (kg < MOQ_KG) {
      ctx.addIssue({ code: "custom", path: ["quantity"], message: `Minimum order quantity is ${MOQ_KG} kg.` });
    }
  });

/** True when quantity is a preset range label (not a typed number). */
export function isQuantityRange(quantity: string) {
  return (QUANTITY_RANGE_VALUES as readonly string[]).includes(quantity);
}

export const quickQuoteSchema = z.object({
  variant: z.literal("quick"),
  name,
  email,
  product,
  message,
  consent,
  [HONEYPOT_FIELD]: honeypot,
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;
export type QuickQuoteInput = z.input<typeof quickQuoteSchema>;
export type QuickQuoteData = z.output<typeof quickQuoteSchema>;

export type QuoteResponse =
  | { ok: true; devMode?: boolean; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
