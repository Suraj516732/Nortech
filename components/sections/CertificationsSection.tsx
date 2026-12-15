"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificationId, certifications, type Certification } from "@/data/certifications";

function activeIndexFromHash() {
  if (typeof window === "undefined") return 0;
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash === "certifications") return 0;
  const index = certifications.findIndex((cert) => certificationId(cert.standard) === hash);
  return index >= 0 ? index : 0;
}

const FAN = [-6, 0, 6] as const;

const MOBILE_CERT_ICON: Record<string, IconName> = {
  "ISO 9001": "award",
  "ISO 14001": "leaf",
  "ISO 45001": "hard-hat",
};

/** Clean A4 preview — scan if present, else white page with ISO + subject only. */
function CertificatePreview({ cert }: { cert: Certification }) {
  if (cert.image) {
    return (
      <Image
        src={cert.image}
        alt={`${cert.standard}:${cert.year} ${cert.subject} certificate`}
        fill
        sizes="(min-width: 1024px) 28vw, 70vw"
        className="object-contain object-top p-3 sm:p-4"
      />
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-[22px] leading-none font-bold tracking-[-0.02em] text-charcoal sm:text-[26px]">
        {cert.standard}
        <span className="font-medium text-charcoal/50">:{cert.year}</span>
      </p>
      <p className="mt-3 text-[14px] font-medium text-charcoal/60 sm:text-[15px]">{cert.subject}</p>
    </div>
  );
}

function CertMeta({ cert, showPdfLink = true }: { cert: Certification; showPdfLink?: boolean }) {
  const rows: { label: string; value: string }[] = [];
  if (cert.body) rows.push({ label: "Certifying body", value: cert.body });
  if (cert.number) rows.push({ label: "Certificate number", value: cert.number });
  if (cert.validUntil) rows.push({ label: "Valid until", value: cert.validUntil });

  if (rows.length === 0 && !(showPdfLink && cert.pdf)) return null;

  return (
    <div className="mt-3 space-y-1.5">
      {rows.map((row) => (
        <p key={row.label} className="text-[13px] leading-snug text-charcoal/70 sm:text-[14px]">
          <span className="font-medium text-charcoal/45">{row.label}: </span>
          {row.value}
        </p>
      ))}
      {showPdfLink && cert.pdf ? (
        <a
          href={cert.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-scarlet underline-offset-4 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          View certificate
          <Icon name="arrow-up-right" className="size-3.5" />
        </a>
      ) : null}
    </div>
  );
}

/** About certifications — stacked cards (mobile), swipe (tablet), fan + rows (desktop). */
export function CertificationsSection() {
  const reduce = Boolean(useReducedMotion());
  const uid = useId();
  const [active, setActive] = useState(activeIndexFromHash);
  const duration = reduce ? 0 : 0.3;

  // ISO badges elsewhere deep-link here (#iso-9001) — select that card when the hash lands.
  useEffect(() => {
    const sync = () => setActive(activeIndexFromHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="on-light scroll-mt-28 bg-tint py-10 sm:py-20 lg:scroll-mt-32 lg:py-[120px]"
    >
      {/* One unique anchor per cert so /about#iso-9001 scrolls here and activates that card. */}
      <div aria-hidden="true" className="relative h-0">
        {certifications.map((cert) => (
          <span
            key={cert.standard}
            id={certificationId(cert.standard)}
            className="absolute top-0 left-0 scroll-mt-28 lg:scroll-mt-32"
          />
        ))}
      </div>
      <div className="container-x">
        <SectionHeading
          id="certifications-title"
          eyebrow="Certifications"
          title="Certified for quality, environment and safety."
          titleClassName="text-[clamp(20px,5.4vw,56px)] leading-[1.08] tracking-[-0.015em] max-md:text-[22px] sm:text-h2"
        />

        {/* Mobile (<768): stacked compact cards */}
        <ul className="mt-6 grid gap-3 md:hidden" aria-label="Certificates">
          {certifications.map((cert) => {
            const icon = MOBILE_CERT_ICON[cert.standard] ?? "shield";
            const label = `${cert.standard}:${cert.year} — ${cert.scope}`;
            const cardClass =
              "flex min-h-[88px] w-full items-center gap-3 rounded-[14px] border-y border-r border-charcoal/[0.06] border-l-[3px] border-l-scarlet bg-white py-3 pr-3 pl-3 shadow-[0_10px_28px_-18px_rgb(20_20_20/0.35)]";

            const inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-[#F8E8E8] text-scarlet">
                  <Icon name={icon} className="size-5" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[18px] leading-tight font-bold text-charcoal">
                    {cert.standard}
                    <span className="font-medium text-charcoal/45">:{cert.year}</span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-charcoal/60">{cert.scope}</span>
                </span>
                {cert.pdf ? (
                  <Icon name="arrow-right" className="size-4 shrink-0 text-charcoal/40" strokeWidth={1.8} />
                ) : null}
              </>
            );

            return (
              <li key={cert.standard}>
                {cert.pdf ? (
                  <a
                    href={cert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${label}`}
                    className={`${cardClass} transition-transform duration-150 ease-precise active:scale-[0.98]`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cardClass} aria-label={label}>
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Tablet (768–1023): swipeable cards — unchanged from prior mobile layout */}
        <ul
          className="-mx-[var(--pad)] mt-8 hidden snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--pad)] pb-2 [--pad:clamp(20px,4vw,48px)] [scrollbar-width:none] md:mt-10 md:flex lg:hidden [&::-webkit-scrollbar]:hidden"
          aria-label="Certificates"
        >
          {certifications.map((cert) => (
            <li
              key={cert.standard}
              className="w-[min(78vw,300px)] shrink-0 snap-center rounded-card border border-charcoal/10 bg-white p-4 shadow-[0_16px_40px_-28px_rgb(20_20_20/0.35)]"
            >
              <div className="relative aspect-[210/297] overflow-hidden rounded-[10px] border border-charcoal/8 bg-white">
                <CertificatePreview cert={cert} />
              </div>
              <p className="mt-4 font-display text-[18px] leading-tight font-bold text-charcoal">
                {cert.standard}
                <span className="font-medium text-charcoal/50">:{cert.year}</span>
              </p>
              <p className="mt-1 text-[14px] text-charcoal/70">{cert.subject}</p>
              <CertMeta cert={cert} />
            </li>
          ))}
        </ul>

        {/* Desktop: fan + rows */}
        <div className="mt-14 hidden items-center gap-12 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <div className="relative mx-auto flex h-[min(520px,58vh)] w-full max-w-[380px] items-center justify-center">
            {certifications.map((cert, i) => {
              const front = active === i;
              const baseRotate = FAN[i] ?? 0;
              const z = front ? 30 : 10 + i;
              const openPdf = () => {
                if (cert.pdf) window.open(cert.pdf, "_blank", "noopener,noreferrer");
              };

              return (
                <motion.button
                  key={cert.standard}
                  type="button"
                  aria-label={
                    cert.pdf
                      ? `Open ${cert.standard}:${cert.year} certificate PDF`
                      : `${cert.standard}:${cert.year} ${cert.subject} preview`
                  }
                  onClick={() => {
                    setActive(i);
                    if (front && cert.pdf) openPdf();
                  }}
                  onFocus={() => setActive(i)}
                  className="absolute aspect-[210/297] w-[78%] origin-bottom cursor-pointer rounded-[12px] border border-charcoal/10 bg-white shadow-[0_22px_50px_-24px_rgb(20_20_20/0.45)] outline-none focus-visible:ring-2 focus-visible:ring-scarlet focus-visible:ring-offset-4"
                  style={{ zIndex: z }}
                  initial={false}
                  animate={{
                    rotate: front ? 0 : baseRotate,
                    x: front ? 0 : (i - 1) * 18,
                    y: front ? -8 : Math.abs(i - 1) * 6,
                    scale: front ? 1.02 : 0.96,
                  }}
                  transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="relative block size-full overflow-hidden rounded-[12px]">
                    <CertificatePreview cert={cert} />
                  </span>
                </motion.button>
              );
            })}
          </div>

          <ul className="relative" role="list">
            {certifications.map((cert, i) => {
              const open = active === i;
              const buttonId = `${uid}-row-${i}`;
              const highlightTransition = reduce
                ? { duration: 0 }
                : { type: "spring" as const, stiffness: 380, damping: 34, mass: 0.65 };
              const ease = reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

              return (
                <li
                  key={cert.standard}
                  className={`relative ${
                    open ? "" : "border-b border-charcoal/10 last:border-b-0"
                  }`}
                >
                  {open ? (
                    <motion.div
                      layoutId={`${uid}-cert-highlight`}
                      className="pointer-events-none absolute inset-y-1 inset-x-0 z-0 rounded-[16px] bg-white shadow-[0_12px_40px_-16px_rgb(20_20_20/0.28),0_2px_8px_-4px_rgb(20_20_20/0.08)]"
                      transition={highlightTransition}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-scarlet"
                      />
                    </motion.div>
                  ) : null}

                  <button
                    type="button"
                    id={buttonId}
                    aria-pressed={open}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="relative z-[1] flex w-full items-center gap-4 px-5 py-5 text-left outline-none sm:gap-5 sm:px-6 sm:py-6"
                  >
                    <motion.span className="min-w-0 flex-1" initial={false} animate={{ x: open ? 6 : 0 }} transition={ease}>
                      <span
                        className={`block font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em] transition-colors duration-300 sm:text-[26px] ${
                          open ? "text-scarlet" : "text-charcoal"
                        }`}
                      >
                        {cert.standard}:{cert.year}
                      </span>
                      <span className="mt-1.5 block text-[15px] font-medium text-charcoal/55 sm:text-[16px]">
                        {cert.subject}
                      </span>
                      <motion.div
                        initial={false}
                        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={ease}
                        className="overflow-hidden"
                      >
                        <div className="pt-1.5">
                          <CertMeta cert={cert} showPdfLink={false} />
                        </div>
                      </motion.div>
                    </motion.span>

                    {cert.pdf ? (
                      <motion.a
                        href={cert.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.standard}:${cert.year} certificate PDF`}
                        onClick={(e) => e.stopPropagation()}
                        initial={false}
                        animate={open ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 12, scale: 0.9 }}
                        transition={ease}
                        className={`grid size-10 shrink-0 place-items-center rounded-full bg-scarlet text-white shadow-[0_10px_22px_-10px_rgb(162_26_26/0.65)] transition-transform duration-200 hover:scale-105 ${
                          open ? "pointer-events-auto" : "pointer-events-none"
                        }`}
                        tabIndex={open ? 0 : -1}
                      >
                        <Icon name="arrow-right" className="size-[18px]" strokeWidth={2.2} />
                      </motion.a>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
