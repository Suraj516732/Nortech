
/** Loading shell matching PageHero's footprint, so streamed pages don't shift. */
export function HeroSkeleton() {
  return (
    <div className="on-dark relative isolate overflow-hidden bg-charcoal" aria-busy="true" aria-label="Loading">
      <div className="container-x flex min-h-[min(62svh,640px)] flex-col justify-end pt-[120px] pb-16 md:pt-[160px] md:pb-24">
        <div className="h-3 w-40 rounded-full bg-white/10" />
        <div className="mt-6 h-14 w-full max-w-[640px] rounded-control bg-white/10" />
        <div className="mt-4 h-5 w-full max-w-[480px] rounded-full bg-white/[0.06]" />
      </div>
    </div>
  );
}
