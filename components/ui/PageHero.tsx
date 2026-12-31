import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/brand/Parallax";
import { JsonLd } from "./JsonLd";
import { site } from "@/data/site";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: { src: string; alt: string };
  crumbs: Crumb[];
  children?: React.ReactNode;
  /** Optional visual on the right (e.g. product pack shot) instead of a background photo. */
  aside?: React.ReactNode;
  /** Extra classes on the H1 (e.g. wider max-width so a long title can sit on two lines). */
  titleClassName?: string;
  /** Wider pack-shot column, used when FeMo shows jumbo bag + drum. */
  asideWide?: boolean;
  /**
   * Photo scrim. `split` keeps the left dark for copy and opens the right
   * so people / plant detail stay visible (About team hero).
   * On mobile, split stacks a full photo above the copy so faces stay unobscured.
   */
  overlay?: "default" | "split";
  /**
   * Product detail hero: on viewports below 768px only, reorder to
   * breadcrumb → label → title → aside → lead → CTAs.
   */
  productLayout?: boolean;
};

/** Charcoal hero for inner pages: photo + overlay, breadcrumbs. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  crumbs,
  children,
  aside,
  titleClassName = "",
  overlay = "default",
  productLayout = false,
  asideWide = false,
}: PageHeroProps) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  const split = overlay === "split";
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      {/* Mobile split: full photo block so the team is fully visible (not under copy). */}
      {image && split ? (
        <div className="relative z-0 aspect-[3/2] w-full md:hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            quality={75}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={DARK_IMAGE_BLUR}
            className="object-cover object-[center_26%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-charcoal/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-charcoal to-transparent"
          />
        </div>
      ) : null}

      {image ? (
        <div className={`absolute inset-0 -z-20 ${split ? "max-md:hidden" : ""}`}>
          <Parallax distance={split ? 36 : 60} className={`absolute inset-x-0 ${split ? "-inset-y-8" : "-inset-y-16"}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={75}
              sizes="100vw"
              placeholder="blur"
              blurDataURL={DARK_IMAGE_BLUR}
              className={`object-cover ${split ? "object-[center_38%]" : ""}`}
            />
          </Parallax>
          {split ? (
            <>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgb(20 20 20 / 0.92) 0%, rgb(20 20 20 / 0.7) 24%, rgb(20 20 20 / 0.28) 48%, rgb(20 20 20 / 0.06) 72%, transparent 100%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(20 20 20 / 0.35) 0%, transparent 26%, transparent 70%, rgb(20 20 20 / 0.42) 100%)",
                }}
              />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
            </>
          )}
        </div>
      ) : null}
      {/* Soft top fade so the transparent header and top bar stay readable over any photo */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 -z-10 h-[220px] bg-gradient-to-b from-charcoal/70 to-transparent ${
          split ? "max-md:hidden" : ""
        }`}
      />
      <div
        className={`container-x grid items-end gap-10 pb-12 sm:gap-12 sm:pb-16 md:pb-24 lg:grid-cols-[1.25fr_0.75fr] ${
          split
            ? "max-md:items-start max-md:gap-3 max-md:pt-3.5 max-md:pb-5 md:min-h-[min(62svh,640px)] md:pt-[160px]"
            : productLayout
              ? "min-h-0 pt-[108px] pb-10 max-md:gap-0 md:min-h-[min(62svh,640px)] md:gap-10 md:pt-[160px] md:pb-24"
              : "min-h-[min(52svh,560px)] pt-[108px] sm:min-h-[min(58svh,600px)] sm:pt-[120px] md:min-h-[min(62svh,640px)] md:pt-[160px]"
        }`}
      >
        <div className={productLayout ? "flex flex-col max-md:gap-0" : undefined}>
          <nav aria-label="Breadcrumb" className={productLayout ? "max-md:order-1" : undefined}>
            <ol
              className={`flex flex-wrap items-center gap-2 text-white/70 ${
                split ? "text-[12px] md:text-sm" : "text-sm"
              }`}
            >
              {trail.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {crumb.href && index < trail.length - 1 ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {crumb.label}
                    </span>
                  )}
                  {index < trail.length - 1 ? <span aria-hidden="true">/</span> : null}
                </li>
              ))}
            </ol>
          </nav>
          <p
            className={`eyebrow text-white/75 sm:mt-10 ${
              split ? "mt-4 max-md:mt-2.5" : productLayout ? "mt-6 max-md:order-2 max-md:mt-5 md:mt-8" : "mt-8"
            }`}
          >
            {eyebrow}
          </p>
          <h1
            className={`mt-4 max-w-[16ch] text-[clamp(30px,7.2vw,88px)] leading-[1.05] font-bold tracking-[-0.02em] sm:mt-5 sm:text-display sm:leading-[var(--text-display--line-height)] sm:tracking-[var(--text-display--letter-spacing)] ${
              split ? "max-md:mt-2.5" : ""
            } ${productLayout ? "max-md:order-3 max-md:mt-3" : ""} ${titleClassName}`}
          >
            {title}
          </h1>

          {/* Product mobile: bag between title and description */}
          {aside && productLayout ? (
            <div className="relative mx-auto mt-5 w-full max-md:order-4 md:hidden">{aside}</div>
          ) : null}

          {lead ? (
            <p
              className={`mt-5 max-w-[56ch] text-[15px] leading-[1.5] text-white/80 sm:mt-7 sm:text-lead ${
                split ? "max-md:mt-2" : ""
              } ${productLayout ? "max-md:order-5 max-md:mt-5" : ""}`}
            >
              {lead}
            </p>
          ) : null}
          {children ? (
            <div
              className={`mt-8 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4 ${
                split ? "max-md:mt-4 max-md:gap-2" : ""
              } ${
                productLayout
                  ? "max-md:order-6 max-md:mt-6 max-md:flex max-md:w-full max-md:flex-row max-md:flex-wrap max-md:gap-2 sm:mt-10 [&_a]:max-md:h-12 [&_a]:max-md:min-w-[min(100%,10.5rem)] [&_a]:max-md:flex-1 [&_a]:max-md:px-3 [&_a]:max-md:text-[13px]"
                  : ""
              }`}
            >
              {children}
            </div>
          ) : null}

          {/* Non-product mobile aside, or product tablet (md–lg) aside under copy */}
          {aside ? (
            <div
              className={
                productLayout
                  ? `relative mx-auto mt-10 hidden w-full md:block lg:hidden ${
                      asideWide ? "max-w-[min(100%,520px)]" : "max-w-[min(100%,360px)]"
                    }`
                  : "relative mx-auto mt-10 w-full max-w-[min(100%,320px)] sm:max-w-[360px] lg:hidden"
              }
            >
              {aside}
            </div>
          ) : null}
        </div>
        {aside ? <div className="relative hidden lg:block">{aside}</div> : null}
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            ...(crumb.href ? { item: new URL(crumb.href, site.url).toString() } : {}),
          })),
        }}
      />
    </section>
  );
}
