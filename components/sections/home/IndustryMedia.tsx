import Image from "next/image";
import { BrandElement } from "@/components/brand/BrandElement";
import type { Industry } from "@/data/industries";

type IndustryMediaProps = {
  industry: Industry;
  sizes: string;
  /** Extra classes for the photo itself (used for the panel zoom and desaturation). */
  imageClassName?: string;
  /** When false, browser defers the decode until nearer viewport / expansion. */
  priority?: boolean;
};

/**
 * Full-bleed photo for an industry, with the two brand overlays on top:
 * a ~10% scarlet tint for brand consistency and a charcoal gradient that keeps white text AA over any photo.
 * With no photo it falls back to charcoal + brand pattern + a large scarlet brand element.
 */
export function IndustryMedia({ industry, sizes, imageClassName = "", priority = false }: IndustryMediaProps) {
  return (
    <>
      {industry.image ? (
        <Image
          src={industry.image}
          alt={industry.imageAlt}
          fill
          sizes={sizes}
          quality={65}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          placeholder="blur"
          className={`object-cover ${imageClassName}`}
          style={{ objectPosition: industry.imagePosition }}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-charcoal">
          <BrandElement className="absolute -right-[12%] -bottom-[14%] w-[88%]" colorClass="text-scarlet" style={{ opacity: 0.9 }} />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-0 bg-scarlet/10" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgb(20 20 20 / 0.95) 0%, rgb(20 20 20 / 0.82) 36%, rgb(20 20 20 / 0.45) 66%, rgb(20 20 20 / 0.3) 100%)",
        }}
      />
    </>
  );
}
