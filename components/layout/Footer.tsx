import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/brand/Logo";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { Icon } from "@/components/ui/Icon";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { footerLinks, site } from "@/data/site";
import { productHref, products } from "@/data/products";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[11px] font-sans font-semibold tracking-[0.14em] text-white/60 uppercase sm:text-label">{children}</h2>;
}

const linkClass =
  "text-[14px] text-white/80 underline decoration-transparent underline-offset-[5px] transition-[color,text-decoration-color] duration-300 hover:text-white hover:decoration-white/55 focus-visible:text-white focus-visible:decoration-white/55 sm:text-[15px]";
const contactLinkClass = `group flex items-center gap-2.5 ${linkClass}`;

export function Footer() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      <BrandPattern tone="light" opacity={0.04} className="-z-10" />

      <div className="container-x grid gap-10 pt-12 pb-9 md:gap-14 md:pt-16 md:pb-12 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:pt-20">
        <div>
          <Link href="/" aria-label="NORTECH Ferro Alloys, home" className="inline-block transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80">
            <span className="flex md:hidden">
              <Logo variant="primary" tone="onDarkAccent" height={52} />
            </span>
            <span className="hidden md:flex">
              <Logo variant="primary" tone="onDarkAccent" height={80} />
            </span>
          </Link>
          <p className="mt-4 max-w-[22ch] font-display text-[18px] leading-snug font-medium sm:mt-6 sm:text-h4">
            {site.tagline}
          </p>
          <p className="mt-2 max-w-[28ch] text-[13px] leading-snug text-white/70 sm:mt-3 sm:text-[14px]">
            Ferro Molybdenum manufacturer in Kanpur since {site.foundedYear}.
          </p>
          <SocialLinks className="mt-5 sm:mt-8" />
        </div>

        {/* Mobile: Company | Products opposite; Contact full-width under. sm+: 3 columns. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-10">
          <nav aria-labelledby="footer-company">
            <FooterHeading>
              <span id="footer-company">Company</span>
            </FooterHeading>
            <ul className="mt-3.5 grid gap-2 sm:mt-5 sm:gap-3">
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

          <nav aria-labelledby="footer-products">
            <FooterHeading>
              <span id="footer-products">Products</span>
            </FooterHeading>
            <ul className="mt-3.5 grid gap-2 sm:mt-5 sm:gap-3">
              {products.map((product) => (
                <li key={product.key}>
                  <Link href={productHref(product)} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-3.5 grid gap-2 sm:mt-5 sm:gap-3">
              <li>
                <a href={site.contact.phoneHref} className={contactLinkClass}>
                  <Icon name="phone" className="size-3.5 shrink-0 text-white/60 transition-colors duration-300 group-hover:text-white/85 sm:size-4" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={site.contact.emailHref} className={contactLinkClass}>
                  <Icon name="mail" className="size-3.5 shrink-0 text-white/60 transition-colors duration-300 group-hover:text-white/85 sm:size-4" />
                  {site.contact.email}
                </a>
              </li>
              {[site.contact.address, site.contact.regionalOffice].map((office) => (
                <li key={office.label}>
                  <a
                    href={office.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${contactLinkClass} items-start`}
                  >
                    <Icon name="pin" className="mt-0.5 size-3.5 shrink-0 text-white/60 transition-colors duration-300 group-hover:text-white/85 sm:size-4" />
                    <span>
                      <span className="block text-[11px] font-semibold tracking-[0.12em] text-white/55 uppercase">{office.label}</span>
                      {office.lines.join(", ")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar: right padding clears floating buttons without adding empty height under the footer. */}
      <div className="border-t border-white/15 bg-white/[0.05]">
        <div className="container-x flex flex-col gap-3 py-4 pr-16 text-[12px] text-white/70 max-md:pb-[max(1rem,env(safe-area-inset-bottom,0px))] sm:gap-4 sm:py-7 sm:pr-20 sm:text-sm md:flex-row md:items-center md:justify-between md:pr-20 min-[1360px]:pr-0">
          <p>
            © <CopyrightYear /> {site.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 sm:gap-x-6 sm:gap-y-2">
            {footerLinks.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-300 hover:text-white hover:decoration-white/55 focus-visible:text-white focus-visible:decoration-white/55"
                >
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
