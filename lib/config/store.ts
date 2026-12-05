import {
  Truck,
  ShieldCheck,
  Lock,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import {
  SHIPPING_THRESHOLD,
  SHIPPING_COST,
  TAX_RATE,
  formatPrice,
} from "@/lib/utils/pricing";

export interface StorePolicies {
  readonly freeShippingThreshold: number;
  readonly freeShippingThresholdLabel: string;
  readonly standardShippingCost: number;
  readonly standardShippingCostLabel: string;
  readonly taxRatePercent: number;
  readonly returnWindowDays: number;
  readonly defaultWarranty: string;
  readonly supportEmail: string;
  readonly supportHours: string;
}

/**
 * Single Source of Truth (SSOT) for store shipping, returns, warranty,
 * and support terms. Derived directly from pricing constants so UI copy
 * and checkout math never drift out of sync.
 */
export const STORE_POLICIES: StorePolicies = {
  freeShippingThreshold: SHIPPING_THRESHOLD,
  freeShippingThresholdLabel: formatPrice(SHIPPING_THRESHOLD, {
    showCents: false,
  }),
  standardShippingCost: SHIPPING_COST,
  standardShippingCostLabel: formatPrice(SHIPPING_COST, { showCents: false }),
  taxRatePercent: Math.round(TAX_RATE * 100),
  returnWindowDays: 30,
  defaultWarranty: "2-Year Limited Warranty",
  supportEmail: "support@odysseycart.com",
  supportHours: "Mon–Fri, 9:00 AM – 6:00 PM EST",
};

export interface TrustPillar {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

/**
 * Single Source of Truth (SSOT) for store service promises on the storefront.
 */
export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "shipping",
    icon: Truck,
    title: "Free Shipping",
    description: `On orders over ${STORE_POLICIES.freeShippingThresholdLabel}`,
  },
  {
    id: "warranty",
    icon: ShieldCheck,
    title: STORE_POLICIES.defaultWarranty,
    description: "Coverage against manufacturing defects",
  },
  {
    id: "security",
    icon: Lock,
    title: "Secure Checkout",
    description: "Encrypted card payments via Stripe",
  },
  {
    id: "returns",
    icon: RotateCcw,
    title: `${STORE_POLICIES.returnWindowDays}-Day Returns`,
    description: "Full refund on unused items",
  },
];

export interface PaymentMethodBadge {
  readonly id: "visa" | "mastercard" | "amex" | "apple-pay" | "google-pay" | "stripe";
  readonly label: string;
}

/**
 * Single Source of Truth (SSOT) for payment methods supported via Stripe PaymentElement.
 * Shared across checkout OrderSummary and storefront Footer.
 */
export const ACCEPTED_PAYMENT_METHODS: readonly PaymentMethodBadge[] = [
  { id: "visa", label: "VISA" },
  { id: "mastercard", label: "Mastercard" },
  { id: "amex", label: "AMEX" },
  { id: "apple-pay", label: "Apple Pay" },
  { id: "google-pay", label: "G Pay" },
  { id: "stripe", label: "Stripe" },
];
