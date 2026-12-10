"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Icon, type IconName } from "@/components/ui/Icon";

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

function ClaimMark({ rank, icon }: { rank?: string; icon: IconName }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 sm:size-11">
      {rank ? (
        <span className="font-display text-[17px] leading-none font-bold tracking-[-0.02em] sm:text-[20px]">{rank}</span>
      ) : (
        <Icon name={icon} className="size-4 text-white sm:size-5" strokeWidth={1.5} />
      )}
    </span>
  );
}

/** Tall scarlet proof panel — map companion on home and /why-us. */
export function CredentialsCard({ claims, stats, className = "" }: CredentialsCardProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <motion.aside
      aria-label="NORTECH credentials"
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`on-scarlet relative isolate w-full max-w-[320px] overflow-hidden rounded-[18px] text-white shadow-[0_32px_64px_-28px_rgb(20_20_20/0.5)] sm:rounded-[22px] ${className}`}
      style={{ background: "linear-gradient(165deg, #A21A1A 0%, #8a1616 55%, #6e1212 100%)" }}
    >
      <ul>
        {claims.map((claim, i) => (
          <motion.li
            key={claim.title}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.12 + i * 0.1 }}
            className={`flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-7 ${
              i > 0 ? "border-t border-white/15" : ""
            }`}
          >
            <ClaimMark rank={claim.rank} icon={claim.icon} />
            <div className="min-w-0">
              <p className="font-display text-[13px] leading-tight font-bold tracking-[0.04em] uppercase sm:text-[16px]">
                {claim.title}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-white/80 sm:mt-1.5 sm:text-[14px]">{claim.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="grid grid-cols-2 border-t border-white/15">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.35 + i * 0.1 }}
            className={`flex flex-col items-center px-2.5 py-3.5 text-center sm:px-4 sm:py-7 ${
              i === 0 ? "border-r border-white/15" : ""
            }`}
          >
            <span className="grid size-8 place-items-center rounded-[8px] bg-white/12 sm:size-10 sm:rounded-[10px]">
              <Icon name={stat.icon} className="size-4 text-white sm:size-5" strokeWidth={1.6} />
            </span>
            <p className="mt-1.5 font-display text-[28px] leading-none font-bold tracking-[-0.03em] sm:mt-3 sm:text-[36px]">
              {stat.value}
            </p>
            <p className="mt-1 max-w-[11ch] text-[9px] leading-snug font-semibold tracking-[0.1em] text-white/75 uppercase sm:mt-2 sm:text-[10px] sm:tracking-[0.12em]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.aside>
  );
}
