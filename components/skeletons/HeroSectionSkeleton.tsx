import { HOMEPAGE_TOKENS } from "@/lib/config/homepage";

/**
 * HeroSectionSkeleton Component
 *
 * Provides a zero-CLS Suspense streaming skeleton precisely matching
 * the geometry and spacing of the HeroSection campaign banner.
 */
export function HeroSectionSkeleton() {
  return (
    <section className="relative w-full overflow-hidden bg-slate-100/75 border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
      <div className={HOMEPAGE_TOKENS.container}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-pulse">
          {/* Left Column Skeleton */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="w-28 h-3 bg-slate-200 rounded-xs mx-auto lg:mx-0" />

            <div className="space-y-3">
              <div className="w-4/5 h-10 sm:h-14 bg-slate-200 rounded-xl mx-auto lg:mx-0" />
              <div className="w-3/5 h-10 sm:h-14 bg-slate-200 rounded-xl mx-auto lg:mx-0" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto lg:mx-0">
              <div className="w-full h-4 bg-slate-200 rounded-md" />
              <div className="w-5/6 h-4 bg-slate-200 rounded-md mx-auto lg:mx-0" />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <div className="w-full sm:w-48 h-12 bg-slate-200 rounded-xl" />
              <div className="w-full sm:w-36 h-12 bg-slate-200 rounded-xl" />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2">
              <div className="w-20 h-3 bg-slate-200 rounded-xs" />
              <div className="w-14 h-3 bg-slate-200 rounded-xs" />
              <div className="w-12 h-3 bg-slate-200 rounded-xs" />
              <div className="w-10 h-3 bg-slate-200 rounded-xs" />
              <div className="w-12 h-3 bg-slate-200 rounded-xs" />
            </div>
          </div>

          {/* Right Column Skeleton */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-5">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/90 rounded-2xl p-3 sm:p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="aspect-square w-full rounded-xl bg-slate-100 mb-3 sm:mb-4" />
                  <div className="w-16 h-3 bg-slate-200 rounded-xs mb-2" />
                  <div className="w-4/5 h-4 sm:h-5 bg-slate-200 rounded-md" />
                  <div className="hidden sm:block w-3/5 h-3 bg-slate-200 rounded-md mt-1.5" />
                </div>
                <div className="pt-2.5 sm:pt-3 mt-2.5 sm:mt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="w-20 h-4 bg-slate-200 rounded-md" />
                  <div className="hidden sm:block w-12 h-4 bg-slate-200 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
