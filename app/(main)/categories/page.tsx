import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCategoryDirectoryData } from "@/lib/data/products";
import { CategoryDirectoryCard } from "@/components/categories/CategoryDirectoryCard";
import { constructMetadata } from "@/lib/utils/seo";

export const metadata: Metadata = constructMetadata({
  title: "All Departments & Categories",
  description:
    "Browse all product departments on OdysseyCart: furniture, audio, workspace tech, lighting, bags, and footwear.",
  url: "/categories",
});

/**
 * All Categories Directory Page (Server Component)
 *
 * Provides a dedicated, high-intent department hub:
 * 1. Breadcrumbs & Header: Immediate contextual navigation and department inventory badge.
 * 2. Photographic Grid: Responsive 3-column cards with live counts and starting prices.
 * 3. SSOT Integration: Pulls directly from MongoDB via `getCategoryDirectoryData`.
 */
export default async function CategoriesPage() {
  const categories = await getCategoryDirectoryData();
  const totalProducts = categories.reduce((sum, cat) => sum + cat.itemCount, 0);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="app-container pt-8 sm:pt-10 pb-24 sm:pb-32">
        {/* 1. Header & Breadcrumbs Shell */}
        <div className="pb-6 mb-8 sm:mb-10 border-b border-slate-200/80">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-4"
          >
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">Categories</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-tight">
                All Departments
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2">
                Browse furniture, audio, workspace tech, lighting, carry, and
                footwear.
              </p>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums shrink-0">
              {categories.length} Departments · {totalProducts} Products
            </p>
          </div>
        </div>

        {/* 2. Responsive Photographic Department Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((category) => (
            <CategoryDirectoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
