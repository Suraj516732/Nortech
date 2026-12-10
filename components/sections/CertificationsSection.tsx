import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, type Certification } from "@/data/certifications";

/** Compact mobile seal — all three fit one row. */
function MobileCertCard({ cert }: { cert: Certification }) {
  const inner = (
    <>
      <span className="grid size-9 place-items-center rounded-full bg-scarlet text-white">
        <Icon name="check" className="size-4" strokeWidth={2.2} />
      </span>
      <p className="mt-2.5 font-display text-[13px] leading-none font-bold tracking-[-0.02em] text-charcoal">
        {cert.standard}
      </p>
      <p className="mt-0.5 text-[11px] font-medium text-charcoal/50">:{cert.year}</p>
      <p className="mt-2 text-[10px] leading-snug text-charcoal/65">{cert.scope}</p>
    </>
  );

  if (cert.image) {
    return (
      <a
        href={cert.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View the ${cert.standard}:${cert.year} certificate`}
        className="flex h-full flex-col items-center rounded-[12px] border border-charcoal/10 bg-white px-2 py-3 text-center"
      >
        {inner}
      </a>
    );
  }

  return (
    <div className="flex h-full flex-col items-center rounded-[12px] border border-charcoal/10 bg-white px-2 py-3 text-center">
      {inner}
    </div>
  );
}

/** Drawn stand-in for a certificate scan (tablet+), until `image` is set. */
function CertificatePlaceholder({ cert }: { cert: Certification }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center bg-white p-6 text-center" aria-hidden="true">
      <span className="h-1.5 w-12 rounded-full bg-scarlet" />
      <p className="mt-6 text-[11px] font-semibold tracking-[0.18em] text-charcoal/50 uppercase">
        Certificate of registration
      </p>
      <p className="mt-4 font-display text-[28px] leading-none font-bold text-charcoal">{cert.standard}</p>
      <p className="mt-1.5 font-display text-[18px] font-medium text-charcoal/55">:{cert.year}</p>
      <span className="mt-7 grid size-14 place-items-center rounded-full bg-scarlet text-white">
        <Icon name="check" className="size-7" strokeWidth={2.2} />
      </span>
      <div className="mt-8 grid w-full gap-2.5">
        <span className="h-1.5 rounded-full bg-charcoal/10" />
        <span className="mx-auto h-1.5 w-5/6 rounded-full bg-charcoal/10" />
        <span className="mx-auto h-1.5 w-4/6 rounded-full bg-charcoal/10" />
      </div>
    </div>
  );
}

/** About page only: ISO certificates — compact 3-up on mobile, full cards from sm up. */
export function CertificationsSection() {
  return (
    <section aria-labelledby="certifications-title" className="on-light bg-tint py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <SectionHeading
          id="certifications-title"
          eyebrow="Certifications"
          title="Certified for quality, environment and safety."
          titleClassName="text-[clamp(22px,5.8vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
        />

        {/* Mobile: three tiny seals in one row */}
        <ul className="mt-6 grid grid-cols-3 gap-2 sm:hidden">
          {certifications.map((cert, i) => (
            <Reveal as="li" key={cert.standard} index={i}>
              <MobileCertCard cert={cert} />
            </Reveal>
          ))}
        </ul>

        {/* Tablet / desktop: full certificate cards */}
        <ul className="mt-14 hidden gap-6 sm:grid md:grid-cols-3">
          {certifications.map((cert, i) => {
            const frame = "relative block aspect-[3/4] overflow-hidden rounded-tile border border-charcoal/10 bg-white";
            return (
              <Reveal as="li" key={cert.standard} index={i}>
                <figure className="h-full rounded-card bg-white p-5">
                  {cert.image ? (
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View the ${cert.standard}:${cert.year} certificate`}
                      className={`${frame} group/cert`}
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.standard}:${cert.year} certificate, ${cert.scope}`}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-contain transition-transform duration-500 ease-precise group-hover/cert:scale-[1.03]"
                      />
                    </a>
                  ) : (
                    <div className={frame}>
                      <CertificatePlaceholder cert={cert} />
                    </div>
                  )}
                  <figcaption className="mt-5 px-1 pb-1">
                    <p className="font-display text-[22px] leading-tight font-semibold text-charcoal">
                      {cert.standard}
                      <span className="font-medium text-charcoal/55">:{cert.year}</span>
                    </p>
                    <p className="mt-1.5 text-[15px] leading-snug text-charcoal/70">{cert.scope}</p>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
