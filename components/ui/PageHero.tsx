import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/brand/Parallax";
import { JsonLd } from "./JsonLd";
import { site } from "@/data/site";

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
};

/** Charcoal hero for inner pages: photo + overlay, breadcrumbs. */
export function PageHero({ eyebrow, title, lead, image, crumbs, children, aside, titleClassName = "" }: PageHeroProps) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      {image ? (
        <div className="absolute inset-0 -z-20">
          <Parallax distance={60} className="absolute -inset-y-16 inset-x-0">
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
        </div>
      ) : null}
      {/* Soft top fade so the transparent header and top bar stay readable over any photo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[220px] bg-gradient-to-b from-charcoal/70 to-transparent" />
      <div className="container-x grid min-h-[min(52svh,560px)] items-end gap-10 pt-[108px] pb-12 sm:min-h-[min(58svh,600px)] sm:gap-12 sm:pt-[120px] sm:pb-16 md:min-h-[min(62svh,640px)] md:pt-[160px] md:pb-24 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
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
          <p className="eyebrow mt-8 text-white/75 sm:mt-10">{eyebrow}</p>
          <h1
            className={`mt-4 max-w-[16ch] text-[clamp(30px,7.2vw,88px)] leading-[1.05] font-bold tracking-[-0.02em] sm:mt-5 sm:text-display sm:leading-[var(--text-display--line-height)] sm:tracking-[var(--text-display--letter-spacing)] ${titleClassName}`}
          >
            {title}
          </h1>
          {lead ? (
            <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.5] text-white/80 sm:mt-7 sm:text-lead">{lead}</p>
          ) : null}
          {children ? (
            <div className="mt-8 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">{children}</div>
          ) : null}
          {aside ? (
            <div className="relative mx-auto mt-10 w-full max-w-[260px] scale-90 sm:max-w-[300px] sm:scale-100 lg:hidden">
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
