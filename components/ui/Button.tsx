import Link from "next/link";
import { Icon, type IconName } from "./Icon";

export type ButtonVariant = "primary" | "white" | "outlineLight" | "outlineDark";
type ButtonSize = "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-scarlet text-white hover:bg-scarlet-hover",
  white: "bg-white text-charcoal hover:bg-tint",
  outlineLight: "border border-white/60 text-white hover:border-white hover:bg-white hover:text-charcoal",
  outlineDark: "border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-white",
};

const SIZES: Record<ButtonSize, string> = {
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `group/btn tap-press inline-flex items-center justify-center gap-3 rounded-control font-sans font-semibold tracking-[0.01em] whitespace-nowrap transition-[color,background-color,border-color,transform,filter,opacity] duration-300 ease-precise touch-manipulation disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${extra}`;
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName | null;
  className?: string;
  children: React.ReactNode;
};

function Arrow({ icon }: { icon: IconName }) {
  return (
    <Icon
      name={icon}
      className="size-[18px] transition-transform duration-300 ease-precise group-hover/btn:translate-x-1 group-active/btn:translate-x-0.5"
      strokeWidth={1.8}
    />
  );
}

type ButtonLinkProps = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon = "arrow-right",
  className = "",
  external = false,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const fileDownload = href.endsWith(".pdf") || href.startsWith("/certificates/");
  if (external || fileDownload || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <span>{children}</span>
        {icon ? <Arrow icon={icon} /> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      <span>{children}</span>
      {icon ? <Arrow icon={icon} /> : null}
    </Link>
  );
}

type ButtonProps = CommonProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({ variant = "primary", size = "md", icon = "arrow-right", className = "", children, ...rest }: ButtonProps) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      <span>{children}</span>
      {icon ? <Arrow icon={icon} /> : null}
    </button>
  );
}

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Inline "View more →" style link. */
export function TextLink({ href, children, tone = "dark", className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group/link tap-press inline-flex items-center gap-2 font-semibold underline-offset-[6px] touch-manipulation hover:underline active:opacity-70 ${
        tone === "dark" ? "text-charcoal decoration-scarlet" : "text-white decoration-white/60"
      } ${className}`}
    >
      <span>{children}</span>
      <Icon
        name="arrow-right"
        className={`size-[18px] transition-transform duration-300 ease-precise group-hover/link:translate-x-1 group-active/link:translate-x-0.5 ${tone === "dark" ? "text-scarlet" : "text-white"}`}
        strokeWidth={1.8}
      />
    </Link>
  );
}
