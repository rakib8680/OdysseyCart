"use client";

import { Truck, RotateCcw, ShieldCheck, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { STORE_POLICIES } from "@/lib/config/store";

interface ProductTrustBadgesProps {
  warranty?: string;
  shippingInfo?: string;
  className?: string;
}

/**
 * ProductTrustBadges Component.
 * Borderless vertical list with hairline dividers displaying verified store
 * shipping, return, warranty, and checkout policies from STORE_POLICIES.
 */
export function ProductTrustBadges({
  warranty,
  shippingInfo,
  className,
}: ProductTrustBadgesProps) {
  const items = [
    {
      icon: Truck,
      title: `Free Shipping Over ${STORE_POLICIES.freeShippingThresholdLabel}`,
      description:
        shippingInfo ||
        `${STORE_POLICIES.standardShippingCostLabel} flat-rate standard shipping on orders under ${STORE_POLICIES.freeShippingThresholdLabel}.`,
    },
    {
      icon: RotateCcw,
      title: `${STORE_POLICIES.returnWindowDays}-Day Returns`,
      description: `Return unused items in original packaging within ${STORE_POLICIES.returnWindowDays} days for a full refund.`,
    },
    {
      icon: ShieldCheck,
      title: warranty || STORE_POLICIES.defaultWarranty,
      description: "Covers manufacturing and material defects under normal use.",
    },
    {
      icon: Lock,
      title: "Encrypted Checkout",
      description:
        "Payments are processed securely via Stripe. Card details are never stored on our servers.",
    },
  ];

  return (
    <div
      role="region"
      aria-label="Delivery and purchase guarantees"
      className={cn(
        "pt-6 mt-6 border-t border-slate-200/80 divide-y divide-slate-100",
        className,
      )}
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 group"
          >
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <h4 className="text-sm font-semibold text-slate-900 leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
