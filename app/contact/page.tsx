import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { leadership } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact NORTECH directors",
  keywords: ["NORTECH contact", "NORTECH directors", "Ferro Molybdenum manufacturer Kanpur"],
  description: "Contact the directors of NORTECH Ferro Alloys by email or phone.",
  path: "/contact",
});

const directors = leadership.filter((person) => /director/i.test(person.role));

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Talk to our directors."
        lead="Email or call a director directly."
        image={{ src: "/images/process/ingot.webp", alt: "Ferro alloy ingot on the production floor" }}
        crumbs={[{ label: "Contact" }]}
      />

      <section aria-label="Director contacts" className="on-light bg-tint py-12 md:py-20">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {directors.map((person) => (
              <li key={person.name} className="rounded-card bg-white p-5 sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-scarlet uppercase">{person.role}</p>
                <h2 className="mt-2 font-display text-[22px] font-bold sm:text-h4">{person.name}</h2>
                <ul className="mt-5 grid gap-3">
                  {person.email ? (
                    <li>
                      <a href={`mailto:${person.email}`} className="flex items-center gap-3 text-[14px] font-semibold text-charcoal hover:text-scarlet sm:text-[15px]">
                        <Icon name="mail" className="size-4 text-scarlet" />
                        {person.email}
                      </a>
                    </li>
                  ) : null}
                  {person.phone ? (
                    <li>
                      <a href={`tel:${person.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-[14px] font-semibold text-charcoal hover:text-scarlet sm:text-[15px]">
                        <Icon name="phone" className="size-4 text-scarlet" />
                        {person.phone}
                      </a>
                    </li>
                  ) : null}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
