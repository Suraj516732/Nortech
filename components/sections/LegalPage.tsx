import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export type LegalSection = { title: string; body: (string | string[])[] };

type LegalPageProps = {
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
};

function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function LegalPage({ title, lead, updated, sections }: LegalPageProps) {
  return (
    <PageTransition>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} lead={lead} crumbs={[{ label: title }]} />
      <section aria-label={title} className="on-light section-y bg-white">
        <div className="container-x">
          <div className="lg:grid lg:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)] lg:items-start lg:gap-x-14 xl:gap-x-20">
            <Reveal variant="fade" className="mb-10 border-b border-charcoal/10 pb-8 lg:sticky lg:top-28 lg:mb-0 lg:border-b-0 lg:pb-0">
              <nav aria-label="On this page">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-charcoal/55 uppercase">On this page</p>
                <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
                  {sections.map((section, index) => (
                    <Reveal
                      key={section.title}
                      as="li"
                      index={index}
                      delay={0.05}
                      className="shrink-0 lg:border-l lg:border-charcoal/10"
                    >
                      <a
                        href={`#${sectionId(section.title)}`}
                        className="block rounded-control px-3 py-2 text-[13px] font-semibold text-charcoal/70 transition-colors hover:bg-tint hover:text-scarlet lg:rounded-none lg:border-l-2 lg:border-transparent lg:bg-transparent lg:px-4 lg:py-2.5 lg:hover:border-scarlet lg:hover:bg-transparent lg:hover:text-scarlet"
                      >
                        {section.title}
                      </a>
                    </Reveal>
                  ))}
                </ol>
              </nav>
            </Reveal>

            <div className="prose-nortech max-w-[78ch] text-[16px] leading-[1.7] text-charcoal/85 sm:text-[17px]">
              {sections.map((section, index) => (
                <Reveal
                  key={section.title}
                  index={Math.min(index, 2)}
                  className="scroll-mt-28"
                >
                  <div id={sectionId(section.title)} className={index === 0 ? "[&>h2]:mt-0" : undefined}>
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
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
