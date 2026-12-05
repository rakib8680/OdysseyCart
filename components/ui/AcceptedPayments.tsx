import { ACCEPTED_PAYMENT_METHODS } from "@/lib/config/store";
import { cn } from "@/lib/utils";

interface AcceptedPaymentsProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Displays supported Stripe payment networks in a restrained monochrome layout.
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
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {ACCEPTED_PAYMENT_METHODS.map((method) => (
          <span
            key={method.id}
            className={cn(
              "inline-flex items-center justify-center h-6 px-2.5 rounded border text-[11px] font-medium tracking-tight select-none",
              isDark
                ? "bg-white/5 border-white/10 text-slate-300"
                : "bg-slate-50 border-slate-200 text-slate-700",
            )}
          >
            {method.label}
          </span>
        ))}
      </div>
    </div>
  );
}
