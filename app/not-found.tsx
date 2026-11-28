import Link from "next/link";
import { BrandElement } from "@/components/brand/BrandElement";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { productHref, products } from "@/data/products";
import { quoteHref } from "@/data/site";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      <BrandElement
        className="pointer-events-none absolute -right-[10%] -bottom-[25%] -z-10 w-[min(70vw,720px)]"
        colorClass="text-scarlet"
        style={{ opacity: 0.85 }}
      />
      <div className="container-x flex min-h-[70svh] flex-col justify-center pt-40 pb-24">
        <p className="eyebrow text-white/75">Error 404</p>
        <h1 className="mt-6 max-w-[14ch] text-display font-bold">This page is not on our order list.</h1>
        <p className="mt-6 max-w-[48ch] text-lead text-white/75">
          The link may be old or mistyped. Try one of our products, or send us your requirement.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/" variant="white" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href={quoteHref} variant="outlineLight" size="lg">
            Request a Quote
          </ButtonLink>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
          {products.map((product) => (
            <li key={product.key}>
              <Link href={productHref(product)} className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-white">
                {product.name}
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
