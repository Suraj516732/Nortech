import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/brand/Logo";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { Icon } from "@/components/ui/Icon";
import { footerLinks, site } from "@/data/site";
import { productHref, products } from "@/data/products";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-label font-sans font-semibold tracking-[0.14em] text-white/60 uppercase">{children}</h2>;
}

const linkClass = "text-white/85 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-charcoal pb-24 text-white md:pb-0">
      <BrandPattern tone="light" opacity={0.04} className="-z-10" />

      <div className="container-x grid gap-14 pt-16 pb-12 md:pt-20 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <Link href="/" aria-label="NORTECH Ferro Alloys, home" className="inline-block">
            <Logo variant="primary" tone="onDarkAccent" height={80} />
          </Link>
          <p className="mt-6 font-display text-h4 font-medium">{site.tagline}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <nav aria-labelledby="footer-products">
            <FooterHeading>
              <span id="footer-products">Products</span>
            </FooterHeading>
            <ul className="mt-5 grid gap-3">
              {products.map((product) => (
                <li key={product.key}>
                  <Link href={productHref(product)} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <FooterHeading>
              <span id="footer-company">Company</span>
            </FooterHeading>
            <ul className="mt-5 grid gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-5 grid gap-3">
              <li>
                <a href={site.contact.phoneHref} className={`flex items-center gap-3 ${linkClass}`}>
                  <Icon name="phone" className="size-4 shrink-0 text-white/60" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={site.contact.emailHref} className={`flex items-center gap-3 ${linkClass}`}>
                  <Icon name="mail" className="size-4 shrink-0 text-white/60" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.address.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-start gap-3 ${linkClass}`}
                >
                  <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-white/60" />
                  <span>{site.contact.address.lines.join(", ")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar: its own tinted strip so it reads as a separate band, with room on the right for the floating buttons. */}
      <div className="border-t border-white/15 bg-white/[0.05]">
        <div className="container-x flex flex-col gap-4 py-7 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:mr-16 min-[1360px]:mr-0">
            <li>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </li>
            {footerLinks.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
