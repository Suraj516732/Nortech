"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { IconName } from "@/components/ui/Icon";

export type CredentialClaim = {
  icon: IconName;
  title: string;
  text: string;
  /** Optional rank mark (e.g. "1") shown instead of the icon. */
  rank?: string;
};

export type CredentialStat = {
  icon: IconName;
  value: string;
  label: string;
};

type CredentialsCardProps = {
  claims: readonly CredentialClaim[];
  stats: readonly CredentialStat[];
  className?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial proof rail beside the map — typography + scarlet spine, not a filled icon card.
 */
export function CredentialsCard({ claims, stats, className = "" }: CredentialsCardProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <motion.aside
      aria-label="NORTECH credentials"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`on-light relative w-full max-w-[300px] border-l-[3px] border-scarlet pl-5 sm:max-w-[320px] sm:pl-6 ${className}`}
    >
      <ul className="grid gap-7 sm:gap-8">
        {claims.map((claim, i) => (
          <motion.li
            key={claim.title}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: reduce ? 0 : 0.08 + i * 0.1 }}
            className="min-w-0"
          >
            <p className="font-display text-[11px] font-semibold tracking-[0.16em] text-scarlet uppercase sm:text-[12px]">
              {claim.rank ? `No. ${claim.rank}` : `0${i + 1}`}
            </p>
            <p className="mt-2 font-display text-[22px] leading-[1.05] font-bold tracking-[-0.02em] text-charcoal sm:text-[26px]">
              {claim.title}
            </p>
            <p className="mt-2 max-w-[28ch] text-[13px] leading-snug text-charcoal/70 sm:text-[14px] sm:leading-[1.45]">
              {claim.text}
            </p>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.28 }}
        className="mt-8 grid grid-cols-2 gap-4 border-t border-charcoal/15 pt-6 sm:mt-10 sm:gap-6 sm:pt-7"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0">
            <p className="font-display text-[40px] leading-none font-bold tracking-[-0.04em] text-charcoal sm:text-[48px]">
              {stat.value}
            </p>
            <p className="mt-2 max-w-[10ch] text-[10px] leading-snug font-semibold tracking-[0.12em] text-charcoal/55 uppercase sm:text-[11px]">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </motion.aside>
  );
}
