"use client";

import { useSearchParams } from "next/navigation";
import { INTENT_VALUES, PRODUCT_VALUES, type QuoteInput } from "@/lib/quote-schema";
import { QuoteForm } from "./QuoteForm";

function pick<T extends readonly string[]>(values: T, value: string | null, fallback: T[number]): T[number] {
  return value && (values as readonly string[]).includes(value) ? (value as T[number]) : fallback;
}

/** Reads ?product=, ?intent= and ?doc= so datasheet CTAs open the form preselected. */
export function QuoteFormFromParams() {
  const params = useSearchParams();
  const product = pick(PRODUCT_VALUES, params.get("product"), "femo") as QuoteInput["product"];
  const intent = pick(INTENT_VALUES, params.get("intent"), "quote") as QuoteInput["intent"];
  const safetyDatasheet = params.get("doc") === "safety";
  return (
    <QuoteForm
      key={`${product}-${intent}-${safetyDatasheet ? "safety" : "standard"}`}
      initialProduct={product}
      initialIntent={intent}
      initialSafetyDatasheet={safetyDatasheet}
    />
  );
}
