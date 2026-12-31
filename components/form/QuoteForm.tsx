"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getProductByKey, packingOptions, productOptions } from "@/data/products";
import { site } from "@/data/site";
import {
  HONEYPOT_FIELD,
  isQuantityRange,
  MOQ_KG,
  QUANTITY_RANGES,
  quoteSchema,
  type QuoteData,
  type QuoteInput,
  type QuoteResponse,
} from "@/lib/quote-schema";

const EXACT_QTY = "__exact__";
import { ConsentCheckbox } from "./ConsentCheckbox";
import { CountryCombobox } from "./CountryCombobox";
import { describedBy, FieldShell, Honeypot, Input, Textarea } from "./fields";
import { Select } from "./Select";

type QuoteFormProps = {
  initialProduct?: QuoteInput["product"];
  initialIntent?: QuoteInput["intent"];
  initialSafetyDatasheet?: boolean;
};

type Status = { kind: "idle" } | { kind: "success"; message: string; devMode?: boolean } | { kind: "error"; message: string };

function defaults(
  product: QuoteInput["product"],
  intent: QuoteInput["intent"],
  safetyDatasheet = false,
): QuoteInput {
  const name = getProductByKey(product)?.name;
  const datasheetMessage =
    intent === "datasheet" && name
      ? safetyDatasheet
        ? `Please send the Safety Datasheet for ${name}.`
        : `Please send the technical datasheet for ${name}.`
      : "";
  return {
    variant: "full",
    intent,
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    product,
    grade: "",
    quantity: "",
    unit: "kg",
    packing: "No preference",
    message: datasheetMessage,
    consent: false,
    [HONEYPOT_FIELD]: "",
  };
}

export function QuoteForm({
  initialProduct = "femo",
  initialIntent = "quote",
  initialSafetyDatasheet = false,
}: QuoteFormProps) {
  const uid = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [exactQty, setExactQty] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: defaults(initialProduct, initialIntent, initialSafetyDatasheet),
    mode: "onTouched",
  });

  const product = useWatch({ control, name: "product" });
  const intent = useWatch({ control, name: "intent" });
  const quantity = useWatch({ control, name: "quantity" });
  const selected = getProductByKey(product);
  const grades = selected?.specs?.rows.map((row) => row.grade) ?? [];
  const id = (name: string) => `${uid}-${name}`;
  const quantitySelectValue = exactQty ? EXACT_QTY : isQuantityRange(quantity) ? quantity : "";

  const onSubmit = async (data: QuoteData) => {
    setStatus({ kind: "idle" });
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as QuoteResponse;
      if (result.ok) {
        setStatus({ kind: "success", message: result.message, devMode: result.devMode });
        setExactQty(false);
        reset(defaults(data.product, data.intent));
        return;
      }
      if (result.fieldErrors) {
        const entries = Object.entries(result.fieldErrors);
        entries.forEach(([field, message], index) =>
          setError(field as keyof QuoteInput, { type: "server", message }, { shouldFocus: index === 0 }),
        );
      }
      setStatus({ kind: "error", message: result.message });
    } catch {
      setStatus({
        kind: "error",
        message: `We could not reach the server. Check your connection, or email ${site.contact.email}.`,
      });
    }
  };

  if (status.kind === "success") {
    return (
      <div ref={(node) => node?.focus()} tabIndex={-1} role="status" className="rounded-card border-t-2 border-scarlet bg-tint p-8 outline-none md:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-scarlet text-white">
          <Icon name="check" className="size-7" strokeWidth={2} />
        </span>
        <h3 className="mt-6 font-display text-h3 font-bold">{status.devMode ? "Request logged (dev mode)" : "Request sent"}</h3>
        <p className="mt-3 max-w-[52ch] text-lead text-charcoal/75">{status.message}</p>
        <Button
          variant="outlineDark"
          className="mt-8"
          icon={null}
          onClick={() => {
            setExactQty(false);
            setStatus({ kind: "idle" });
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative" aria-describedby={`${uid}-required`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-charcoal/10 pb-5 sm:mb-8 sm:pb-6">
        <fieldset className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
          <legend className="sr-only">I would like</legend>
          <span aria-hidden="true" className="text-[13px] font-semibold sm:text-[15px]">
            I would like
          </span>
          <div className="inline-grid w-full max-w-sm grid-cols-2 rounded-control border border-charcoal/20 p-1 sm:w-auto">
            {[
              { value: "quote", label: "A quote" },
              { value: "datasheet", label: "A datasheet" },
            ].map((option) => (
              <label
                key={option.value}
                className={`cursor-pointer rounded-[7px] px-3 py-2 text-center text-[13px] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-scarlet sm:px-5 sm:py-2.5 sm:text-[15px] ${
                  intent === option.value ? "bg-charcoal text-white" : "text-charcoal hover:bg-tint"
                }`}
              >
                <input type="radio" value={option.value} className="sr-only" {...register("intent")} />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <p id={`${uid}-required`} className="text-[12px] text-charcoal/70 sm:text-sm">
          Fields marked <span className="text-scarlet">*</span> are required.
        </p>
      </div>

      {status.kind === "error" || errorCount > 0 ? (
        <div role="alert" className="mb-8 flex gap-3 rounded-control border-l-2 border-scarlet bg-tint p-5 text-[15px]">
          <Icon name="close" className="mt-0.5 size-5 shrink-0 text-scarlet" strokeWidth={2} />
          <p>{status.kind === "error" ? status.message : "Please fix the highlighted fields and send again."}</p>
        </div>
      ) : null}

      <div className="grid gap-x-5 gap-y-5 sm:gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        <FieldShell id={id("name")} label="Full name" required error={errors.name?.message}>
          <Input
            id={id("name")}
            autoComplete="name"
            invalid={!!errors.name}
            aria-describedby={describedBy(id("name"), undefined, errors.name?.message)}
            {...register("name")}
          />
        </FieldShell>
        <FieldShell id={id("company")} label="Company" required error={errors.company?.message}>
          <Input
            id={id("company")}
            autoComplete="organization"
            invalid={!!errors.company}
            aria-describedby={describedBy(id("company"), undefined, errors.company?.message)}
            {...register("company")}
          />
        </FieldShell>
        <FieldShell id={id("email")} label="Work email" required error={errors.email?.message}>
          <Input
            id={id("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            invalid={!!errors.email}
            aria-describedby={describedBy(id("email"), undefined, errors.email?.message)}
            {...register("email")}
          />
        </FieldShell>
        <FieldShell id={id("phone")} label="Phone" error={errors.phone?.message}>
          <Input
            id={id("phone")}
            type="tel"
            autoComplete="tel"
            invalid={!!errors.phone}
            aria-describedby={describedBy(id("phone"), undefined, errors.phone?.message)}
            {...register("phone")}
          />
        </FieldShell>
        <FieldShell id={id("country")} label="Country" required error={errors.country?.message}>
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <CountryCombobox
                id={id("country")}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                invalid={!!errors.country}
                aria-describedby={describedBy(id("country"), undefined, errors.country?.message)}
                ref={field.ref}
              />
            )}
          />
        </FieldShell>
        <FieldShell id={id("product")} label="Product" required error={errors.product?.message}>
          <Select
            id={id("product")}
            invalid={!!errors.product}
            aria-describedby={describedBy(id("product"), undefined, errors.product?.message)}
            {...register("product")}
          >
            {productOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </FieldShell>
        <FieldShell
          id={id("grade")}
          label="Grade"
          hint={grades.length ? `For example ${grades.slice(0, 2).join(" or ")}` : "Your target chemistry, if known"}
          error={errors.grade?.message}
        >
          <Input
            id={id("grade")}
            list={grades.length ? id("grades") : undefined}
            invalid={!!errors.grade}
            aria-describedby={describedBy(id("grade"), "hint", errors.grade?.message)}
            {...register("grade")}
          />
          {grades.length ? (
            <datalist id={id("grades")}>
              {grades.map((grade) => (
                <option key={grade} value={grade} />
              ))}
            </datalist>
          ) : null}
        </FieldShell>
        <FieldShell
          id={id("quantity")}
          label="Quantity"
          required={intent === "quote"}
          hint={`Minimum order ${MOQ_KG} kg — pick a range, or enter an exact amount in kg or MT`}
          error={errors.quantity?.message}
        >
          <div className="grid gap-2">
            <Select
              key={exactQty ? "qty-exact" : `qty-${quantitySelectValue || "empty"}`}
              id={id("quantity-mode")}
              invalid={!!errors.quantity && !exactQty}
              aria-label="Quantity range"
              aria-describedby={describedBy(id("quantity"), "hint", errors.quantity?.message)}
              value={quantitySelectValue}
              onChange={(event) => {
                const next = event.target.value;
                if (next === EXACT_QTY) {
                  setExactQty(true);
                  setValue("quantity", "", { shouldValidate: false, shouldDirty: true });
                  setValue("unit", "kg", { shouldDirty: true });
                  return;
                }
                setExactQty(false);
                setValue("quantity", next, { shouldValidate: true, shouldDirty: true, shouldTouch: true });
                setValue("unit", "kg", { shouldDirty: true });
              }}
            >
              <option value="" disabled>
                Select quantity range
              </option>
              {QUANTITY_RANGES.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
              <option value={EXACT_QTY}>Enter exact quantity</option>
            </Select>

            {exactQty ? (
              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-[1fr_minmax(5.5rem,7.5rem)]">
                <Input
                  id={id("quantity")}
                  inputMode="decimal"
                  placeholder="e.g. 250"
                  invalid={!!errors.quantity}
                  aria-label="Exact quantity"
                  aria-describedby={describedBy(id("quantity"), "hint", errors.quantity?.message)}
                  {...register("quantity")}
                />
                <Select aria-label="Quantity unit" {...register("unit")}>
                  <option value="kg">kg</option>
                  <option value="MT">MT</option>
                </Select>
              </div>
            ) : (
              <>
                <input type="hidden" {...register("quantity")} />
                <input type="hidden" {...register("unit")} />
              </>
            )}
          </div>
        </FieldShell>
        <FieldShell id={id("packing")} label="Packing preference" error={errors.packing?.message}>
          <Select id={id("packing")} invalid={!!errors.packing} {...register("packing")}>
            {packingOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FieldShell>
        <FieldShell id={id("message")} label="Message" className="md:col-span-2 lg:col-span-3" error={errors.message?.message}>
          <Textarea
            id={id("message")}
            rows={4}
            placeholder="Size range, destination port, delivery schedule, or anything else we should know."
            invalid={!!errors.message}
            aria-describedby={describedBy(id("message"), undefined, errors.message?.message)}
            {...register("message")}
          />
        </FieldShell>
      </div>

      <Honeypot {...register(HONEYPOT_FIELD)} />
      <input type="hidden" {...register("variant")} />

      <div className="mt-8 grid gap-5 border-t border-charcoal/10 pt-8">
        <ConsentCheckbox id={id("consent")} registration={register("consent")} error={errors.consent?.message} />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" disabled={isSubmitting} aria-disabled={isSubmitting}>
            {isSubmitting
              ? "Sending…"
              : intent === "datasheet"
                ? initialSafetyDatasheet
                  ? "Request Safety Datasheet"
                  : "Request datasheet"
                : "Send quote request"}
          </Button>
          <p className="max-w-[40ch] text-sm text-charcoal/70">We use your details only to answer this request.</p>
        </div>
      </div>
    </form>
  );
}
