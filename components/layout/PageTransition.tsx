import { ViewTransition } from "react";

/** Wrap each page's content so route changes cross-fade with a short rise. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
