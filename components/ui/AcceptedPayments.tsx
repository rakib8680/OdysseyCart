import {
  ACCEPTED_PAYMENT_METHODS,
  type PaymentMethodBadge,
} from "@/lib/config/store";
import { cn } from "@/lib/utils";

interface AcceptedPaymentsProps {
  variant?: "light" | "dark";
  className?: string;
}

function renderPaymentMark(
  id: PaymentMethodBadge["id"],
  isDark: boolean,
) {
  switch (id) {
    case "visa":
      return (
        <span
          className={cn(
            "text-[10px] font-bold tracking-wider italic",
            isDark ? "text-white" : "text-blue-700",
          )}
        >
          VISA
        </span>
      );
    case "mastercard":
      return (
        <span className="inline-flex items-center gap-1.5">
          <span className="flex -space-x-1" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] opacity-90" />
          </span>
          <span
            className={cn(
              "text-[10px] font-medium",
              isDark ? "text-slate-300" : "text-slate-700",
            )}
          >
            Mastercard
          </span>
        </span>
      );
    case "amex":
      return (
        <span
          className={cn(
            "text-[10px] font-bold tracking-wider",
            isDark ? "text-sky-400" : "text-blue-600",
          )}
        >
          AMEX
        </span>
      );
    case "apple-pay":
      return (
        <span
          className={cn(
            "text-[10px] font-medium",
            isDark ? "text-slate-200" : "text-slate-800",
          )}
        >
          Apple Pay
        </span>
      );
    case "google-pay":
      return (
        <span
          className={cn(
            "text-[10px] font-medium",
            isDark ? "text-slate-200" : "text-slate-800",
          )}
        >
          <span
            className={cn(
              "font-bold",
              isDark ? "text-sky-400" : "text-blue-600",
            )}
          >
            G
          </span>{" "}
          Pay
        </span>
      );
    case "stripe":
      return (
        <span
          className={cn(
            "text-[10px] font-bold tracking-tight lowercase",
            isDark ? "text-indigo-300" : "text-indigo-600",
          )}
        >
          stripe
        </span>
      );
  }
}

/**
 * Displays payment method badges supported via Stripe PaymentElement.
 * Reused across Checkout OrderSummary (light) and Footer (dark).
 */
export function AcceptedPayments({
  variant = "light",
  className,
}: AcceptedPaymentsProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        isDark ? "" : "px-6 py-4 border-t border-slate-100",
        className,
      )}
      aria-label="Accepted payment methods"
    >
      {!isDark && (
        <p className="text-[11px] font-medium text-slate-500 mb-2">
          Accepted payment methods
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
        {ACCEPTED_PAYMENT_METHODS.map((method) => (
          <span
            key={method.id}
            className={cn(
              "h-6 px-2.5 rounded border inline-flex items-center justify-center select-none",
              isDark
                ? "bg-white/6 border-white/10"
                : "bg-white border-slate-200",
            )}
          >
            {renderPaymentMark(method.id, isDark)}
          </span>
        ))}
      </div>
    </div>
  );
}
