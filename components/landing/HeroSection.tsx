import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getProductListings,
  getFeaturedProducts,
  getNewArrivals,
} from "@/lib/data/products";
import { PRODUCT_CATEGORIES } from "@/lib/config/products";
import { formatPrice, calculateDiscountedPrice } from "@/lib/utils/pricing";
import { getProductImageUrl } from "@/lib/utils/productImages";
import { HOMEPAGE_TOKENS } from "@/lib/config/homepage";

/**
 * HeroSection Component (Server Component)
 *
 * Premier Multi-Department Commercial Retail Storefront Hero.
 * Welcomes shoppers with an inclusive lifestyle narrative, department gateway
 * quick-jump pills, and a balanced multi-department visual showcase (Furniture + Tech).
 */
export async function HeroSection() {
  // Query representative items across distinct departments for visual balance
  const [furnitureProducts, techProducts] = await Promise.all([
    getProductListings({
      filter: { category: "Furniture" },
      sort: { isFeatured: -1, averageRating: -1, createdAt: -1 },
      limit: 1,
    }),
    getProductListings({
      filter: { category: "Tech" },
      sort: { isFeatured: -1, averageRating: -1, createdAt: -1 },
      limit: 1,
    }),
  ]);

  let primaryProduct = furnitureProducts[0] || null;
  let secondaryProduct = techProducts[0] || null;

  // Graceful fallback to featured products if a category has no inventory
  if (!primaryProduct || !secondaryProduct) {
    const featured = await getFeaturedProducts(2);
    if (!primaryProduct) primaryProduct = featured[0] || null;
    if (!secondaryProduct) secondaryProduct = featured[1] || null;
  }

  // Secondary fallback to newest catalog arrivals
  if (!primaryProduct) {
    const arrivals = await getNewArrivals(2);
    primaryProduct = arrivals[0] || null;
    secondaryProduct = arrivals[1] || null;
  }

  const spotlightProducts = [primaryProduct, secondaryProduct].filter(
    (product): product is NonNullable<typeof product> => Boolean(product),
  );

  return (
    <section className="relative w-full overflow-hidden bg-slate-100/75 border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
      <div className={HOMEPAGE_TOKENS.container}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* =============================================================== */}
          {/* LEFT COLUMN: RETAIL BRAND INVITATION & DEPARTMENT LINKS         */}
          {/* =============================================================== */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 text-center lg:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600">
              Odyssey Catalog
            </p>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.08]">
              Objects for Work, <br className="hidden sm:inline" />
              <span className="text-emerald-600">Home &amp; Daily Carry.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              Desks, audio gear, lighting, workspace tech, and bags built for{" "}
              <span className="text-slate-900 font-medium">everyday use.</span>
            </p>

            {/* Commercial Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
              <Link
                href="/items"
                className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all duration-200 flex items-center justify-center gap-2 group shadow-md shadow-slate-900/10 active:scale-95"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/items?sort=discount"
                className="w-full sm:w-auto px-7 py-3.5 bg-white text-slate-900 border border-slate-300/80 hover:border-slate-400 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center active:scale-95 shadow-2xs"
              >
                <span>View Sale</span>
              </Link>
            </div>

            {/* Department Quick-Jump Links (DRY from PRODUCT_CATEGORIES) */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-medium">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Departments:
              </span>
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="text-slate-600 hover:text-slate-900 underline-offset-4 hover:underline transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN: 2-UP EDITORIAL PRODUCT SHOWCASE                   */}
          {/* =============================================================== */}
          <div className="lg:col-span-7">
            {spotlightProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {spotlightProducts.map((product, index) => {
                  const hasDiscount = product.discount > 0;
                  const finalPrice = hasDiscount
                    ? calculateDiscountedPrice(product.price, product.discount)
                    : product.price;

                  return (
                    <Link
                      key={product._id}
                      href={`/items/${product.slug}`}
                      className="group bg-white border border-slate-200/90 rounded-2xl p-3 sm:p-5 flex flex-col justify-between shadow-xs hover:shadow-lg hover:border-slate-300 transition-all duration-300"
                    >
                      <div>
                        <div className="aspect-square w-full rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center p-4 sm:p-6 overflow-hidden mb-3 sm:mb-4">
                          <img
                            src={getProductImageUrl(product.images)}
                            alt={product.title}
                            fetchPriority={index === 0 ? "high" : undefined}
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                        </div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {product.category}
                        </p>

                        <h3 className="font-bold text-slate-900 text-xs sm:text-base group-hover:text-emerald-700 transition-colors line-clamp-1 mt-1">
                          {product.title}
                        </h3>

                        <p className="hidden sm:block text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="pt-2.5 sm:pt-3 mt-2.5 sm:mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="font-extrabold text-xs sm:text-base text-slate-900">
                            {formatPrice(finalPrice)}
                          </span>
                          {hasDiscount && (
                            <>
                              <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                                {formatPrice(product.price)}
                              </span>
                              <span className="bg-rose-50 text-rose-600 border border-rose-200/60 text-[9px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-full">
                                -{product.discount}%
                              </span>
                            </>
                          )}
                        </div>

                        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors shrink-0">
                          <span>View</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400">
                <p>New collections arriving soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
