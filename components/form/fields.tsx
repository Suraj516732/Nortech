import { forwardRef } from "react";
import { Icon } from "@/components/ui/Icon";

type Tone = "light" | "scarlet";

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
};

export function describedBy(id: string, hint?: string, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

export function FieldShell({ id, label, required, hint, error, tone = "light", className = "", children }: FieldShellProps) {
  const muted = tone === "light" ? "text-charcoal/70" : "text-white/80";
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-[13px] font-semibold sm:text-[15px] ${tone === "light" ? "text-charcoal" : "text-white"}`}>
        {label}
        {required ? (
          <span className={tone === "light" ? "text-scarlet" : "text-white"} aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className={`font-normal ${muted}`}> (optional)</span>
        )}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className={`mt-1 text-[12px] sm:text-sm ${muted}`}>
          {hint}
        </p>
      ) : null}
      <div className="mt-1.5 sm:mt-2">{children}</div>
      {error ? (
        <p
          id={`${id}-error`}
          className={`mt-2 flex items-start gap-2 text-sm font-semibold ${tone === "light" ? "text-scarlet" : "text-white"}`}
        >
          <Icon name="close" className="mt-0.5 size-4 shrink-0" strokeWidth={2.2} />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function controlClasses(invalid: boolean, tone: Tone = "light") {
  const base =
    "block w-full rounded-control border bg-white px-3 text-[14px] text-charcoal placeholder:text-charcoal/45 transition-colors duration-200 focus:outline-2 focus:outline-offset-2 sm:px-4 sm:text-[15px] md:text-base";
  if (tone === "scarlet") {
    return `${base} h-11 border-white/0 focus:outline-white sm:h-12 md:h-14 ${invalid ? "outline-2 outline-white" : ""}`;
  }
  return `${base} h-11 focus:border-charcoal focus:outline-scarlet sm:h-12 md:h-14 ${invalid ? "border-scarlet" : "border-charcoal/25 hover:border-charcoal/50"}`;
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; tone?: Tone };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ invalid = false, tone = "light", className = "", ...rest }, ref) {
  return <input ref={ref} aria-invalid={invalid || undefined} className={`${controlClasses(invalid, tone)} ${className}`} {...rest} />;
});

/** The dropdown lives in ./Select (custom listbox with a hidden native select). */

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean; tone?: Tone };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, tone = "light", className = "", ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`${controlClasses(invalid, tone).replace("h-11", "").replace("sm:h-12", "").replace("md:h-14", "")} min-h-24 resize-y py-2.5 sm:min-h-28 sm:py-3 md:min-h-36 md:py-3.5 ${className}`}
      {...rest}
    />
  );
});

/** Off-screen field that only bots fill in. */
export const Honeypot = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Honeypot(props, ref) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
});
