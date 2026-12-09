import { Lock } from "lucide-react";
import { NavBrand } from "@/components/navbar/NavBrand";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 ">
        <div className="app-container h-16 flex items-center justify-between">
          <NavBrand />
          <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full app-container py-8">
        {children}
      </main>
    </div>
  );
}
