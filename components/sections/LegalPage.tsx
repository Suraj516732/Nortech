import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";

export type LegalSection = { title: string; body: (string | string[])[] };

type LegalPageProps = {
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({ title, lead, updated, sections }: LegalPageProps) {
  return (
    <PageTransition>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} lead={lead} crumbs={[{ label: title }]} />
      <section aria-label={title} className="on-light section-y bg-white">
        <div className="container-x">
          <div className="prose-nortech max-w-[72ch] text-charcoal/85">
            {sections.map((section) => (
              <div key={section.title}>
                <h2>{section.title}</h2>
                {section.body.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul key={i}>
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{block}</p>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
