import { Icon } from "@/components/ui/Icon";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { socialLinks, site } from "@/data/site";

/**
 * Slim 36px bar above the header: direct contact + social icons.
 * `overlay` (home page, over the hero): transparent, separated from the header by a 1px white 10% line.
 * Otherwise a solid charcoal bar.
 */
export function TopBar({ overlay = false }: { overlay?: boolean }) {
  return (
    <div className={`on-dark hidden text-white md:block ${overlay ? "border-b border-white/10 bg-transparent" : "bg-charcoal"}`}>
      <div className="container-x flex h-9 items-center justify-between gap-6">
        <ul aria-label="Social media" className="flex items-center gap-1">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="grid size-8 place-items-center opacity-90 transition-opacity hover:opacity-100"
              >
                <SocialBrandIcon name={item.icon} className="size-3.5" tone="onDark" />
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex items-center gap-6 text-[13px] font-semibold">
          <li>
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white">
              <Icon name="phone" className="size-4" />
              {site.contact.phone}
            </a>
          </li>
          <li className="hidden lg:block">
            <a href={site.contact.emailHref} className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white">
              <Icon name="mail" className="size-4" />
              {site.contact.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
