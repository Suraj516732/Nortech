"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { Icon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/Button";
import { productOptions } from "@/data/products";
import { HONEYPOT_FIELD, quickQuoteSchema, type QuickQuoteData, type QuickQuoteInput, type QuoteResponse } from "@/lib/quote-schema";
import { ConsentCheckbox } from "./ConsentCheckbox";
import { describedBy, Honeypot, Input, Textarea } from "./fields";
import { Select } from "./Select";

const DEFAULTS: QuickQuoteInput = {
  variant: "quick",
  name: "",
  email: "",
  product: "femo",
  message: "",
  consent: false,
  [HONEYPOT_FIELD]: "",
};

/** Compact quote form for the scarlet CTA band. White on scarlet only. */
export function QuickQuoteForm() {
  const uid = useId();
  const [result, setResult] = useState<QuoteResponse | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuickQuoteInput, unknown, QuickQuoteData>({
    resolver: zodResolver(quickQuoteSchema),
    defaultValues: DEFAULTS,
    mode: "onTouched",
  });

  const onSubmit = async (data: QuickQuoteData) => {
    setResult(null);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json()) as QuoteResponse;
      if (!body.ok && body.fieldErrors) {
        Object.entries(body.fieldErrors).forEach(([field, message], index) =>
          setError(field as keyof QuickQuoteInput, { type: "server", message }, { shouldFocus: index === 0 }),
        );
      }
      if (body.ok) reset(DEFAULTS);
      setResult(body);
    } catch {
      setResult({ ok: false, message: "We could not reach the server. Please email contact@nofal.in." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative" aria-label="Quick quote request">
      <div className="grid gap-2 sm:gap-3 md:grid-cols-[1fr_1.2fr_1fr] md:items-start">
        <div>
          <label htmlFor={`${uid}-name`} className="sr-only">
            Full name
          </label>
          <Input
            id={`${uid}-name`}
            tone="scarlet"
            placeholder="Full name"
            autoComplete="name"
            invalid={!!errors.name}
            aria-describedby={describedBy(`${uid}-name`, undefined, errors.name?.message)}
            {...register("name")}
          />
          {errors.name ? (
            <p id={`${uid}-name-error`} className="mt-2 text-[14px] leading-snug font-semibold text-white">
              {errors.name.message}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="sr-only">
            Work email
          </label>
          <Input
            id={`${uid}-email`}
            tone="scarlet"
            type="email"
            placeholder="Work email"
            autoComplete="email"
            invalid={!!errors.email}
            aria-describedby={describedBy(`${uid}-email`, undefined, errors.email?.message)}
            {...register("email")}
          />
          {errors.email ? (
            <p id={`${uid}-email-error`} className="mt-2 text-[14px] leading-snug font-semibold text-white">
              {errors.email.message}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${uid}-product`} className="sr-only">
            Product
          </label>
          <Select id={`${uid}-product`} tone="scarlet" invalid={!!errors.product} {...register("product")}>
            {productOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          {errors.product ? (
            <p className="mt-2 text-[14px] leading-snug font-semibold text-white">{errors.product.message}</p>
          ) : null}
        </div>
        <div className="md:col-span-3">
          <label htmlFor={`${uid}-message`} className="sr-only">
            Message
          </label>
          <Textarea
            id={`${uid}-message`}
            tone="scarlet"
            rows={3}
            placeholder="Message (optional): size range, destination port, delivery schedule…"
            className="min-h-[72px] sm:min-h-[96px]"
            invalid={!!errors.message}
            aria-describedby={describedBy(`${uid}-message`, undefined, errors.message?.message)}
            {...register("message")}
          />
          {errors.message ? (
            <p id={`${uid}-message-error`} className="mt-2 text-[14px] leading-snug font-semibold text-white">
              {errors.message.message}
            </p>
          ) : null}
        </div>
        <div className="md:col-span-3">
          <ConsentCheckbox
            id={`${uid}-consent`}
            tone="scarlet"
            registration={register("consent")}
            error={errors.consent?.message}
          />
        </div>
        <div className="md:col-span-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClasses("white", "lg", "h-12! w-full text-[15px] sm:h-14! sm:text-base md:w-auto")}
          >
            <span>{isSubmitting ? "Sending…" : "Request a Quote"}</span>
            <Icon name="arrow-right" className="size-[18px] transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <Honeypot {...register(HONEYPOT_FIELD)} />
      <input type="hidden" {...register("variant")} />
      <div aria-live="polite" className="mt-4 min-h-6 text-[15px] font-semibold text-white">
        {result ? (
          <p className="flex items-center gap-2">
            <Icon name={result.ok ? "check" : "close"} className="size-5" strokeWidth={2} />
            {result.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
