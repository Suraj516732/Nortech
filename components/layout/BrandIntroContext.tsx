"use client";

import { createContext, useContext } from "react";

export type BrandIntroState = {
  /** True while the first-visit splash is active (or pending). */
  active: boolean;
  /** True once the hero should animate in / stay fully visible. */
  revealHero: boolean;
};

const BrandIntroContext = createContext<BrandIntroState>({
  active: false,
  revealHero: true,
});

export function BrandIntroProvider({
  value,
  children,
}: {
  value: BrandIntroState;
  children: React.ReactNode;
}) {
  return <BrandIntroContext.Provider value={value}>{children}</BrandIntroContext.Provider>;
}

export function useBrandIntro() {
  return useContext(BrandIntroContext);
}
