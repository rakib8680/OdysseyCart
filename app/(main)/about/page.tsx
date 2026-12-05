import Link from "next/link";
import { Package, Shield, Truck, RotateCcw } from "lucide-react";

import { constructMetadata } from "@/lib/utils/seo";
import { STORE_POLICIES } from "@/lib/config/store";

export const metadata = constructMetadata({
  title: "About Us",
  description:
    "About OdysseyCart — workspace furniture, audio gear, lighting, bags, and everyday goods.",
  url: "/about",
});

const highlights = [
  {
    icon: Package,
    title: "Focused Catalog",
    description:
      "Furniture, audio, workspace tech, lighting, carry, and footwear chosen for durability and daily function.",
  },
  {
    icon: Truck,
    title: "Transparent Shipping",
    description: `Orders of ${STORE_POLICIES.freeShippingThresholdLabel} or more ship free. Orders below that ship for a flat ${STORE_POLICIES.standardShippingCostLabel}.`,
  },
  {
    icon: RotateCcw,
    title: `${STORE_POLICIES.returnWindowDays}-Day Returns`,
    description: `Unused items in original packaging can be returned within ${STORE_POLICIES.returnWindowDays} days for a full refund.`,
  },
  {
    icon: Shield,
    title: STORE_POLICIES.defaultWarranty,
    description:
      "Coverage against manufacturing defects, backed by Stripe-secured checkout.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Intro */}
      <section className="border-b border-slate-200/60">
        <div className="app-container py-20 md:py-28">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6 max-w-3xl">
            Goods for work, home, and daily carry.
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed mb-8">
            OdysseyCart brings together desks, seating, lighting, audio gear,
            bags, and footwear with straightforward pricing and clear policies.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/items"
              className="px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl text-sm font-semibold hover:border-slate-400 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="bg-slate-50/70">
        <div className="app-container py-16 md:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-10">
            How we operate
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 border border-slate-200"
              >
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-slate-700" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
