import Link from "next/link";
import type { UseFormRegisterReturn } from "react-hook-form";

type Tone = "light" | "scarlet";

type ConsentCheckboxProps = {
  id: string;
  registration: UseFormRegisterReturn;
  error?: string;
  tone?: Tone;
};

/** Required privacy consent for quote / contact forms. */
export function ConsentCheckbox({ id, registration, error, tone = "light" }: ConsentCheckboxProps) {
  const light = tone === "light";
  return (
    <div>
      <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 text-[13px] leading-snug sm:text-[14px] ${light ? "text-charcoal/80" : "text-white/85"}`}>
        <input
          id={id}
          type="checkbox"
          className={`mt-0.5 size-[18px] shrink-0 rounded-[4px] border accent-scarlet focus-visible:outline-2 focus-visible:outline-offset-2 ${
            light
              ? "border-charcoal/35 focus-visible:outline-scarlet"
              : "border-white/40 bg-white focus-visible:outline-white"
          }`}
          {...registration}
        />
        <span>
          I agree to the{" "}
          <Link
            href="/privacy"
            className={`font-semibold underline underline-offset-4 ${light ? "text-charcoal hover:text-scarlet" : "text-white hover:text-white"}`}
          >
            privacy policy
          </Link>{" "}
          and consent to NORTECH contacting me about this enquiry.
        </span>
      </label>
      {error ? (
        <p
          id={`${id}-error`}
          className={`mt-2 text-[14px] leading-snug font-semibold ${light ? "text-scarlet" : "text-white"}`}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
