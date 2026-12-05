"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { DollarSign, Package, ShoppingBag } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { DashboardQuickLinks } from "@/components/dashboard/DashboardQuickLinks";
import { ADMIN_MENU } from "@/lib/config/dashboard";
import { getAdminStats } from "@/app/actions/admin";
import type { AdminStats } from "@/lib/types/admin";
import { StatsCardSkeleton } from "@/components/skeletons";
import { AnalyticsDashboard } from "@/components/analytics/AnalyticsDashboard";

const ADMIN_DESCRIPTIONS: Record<string, string> = {
  "/admin/orders": "View and manage all customer orders",
  "/admin/products": "Add, edit, and manage your product catalog",
  "/admin/reviews": "Approve or remove customer product reviews",
};

export default function AdminPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      if (!user) return;
      const result = await getAdminStats(user.uid);
      if (result.success) {
        setStats(result.stats);
      }
      setLoading(false);
    }
    fetchStats();
  }, [user]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
          Overview of your store performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {loading ? (
          <>
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              label="Total Revenue"
              value={`$${(stats?.totalRevenue ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
              icon={DollarSign}
              accentColor="emerald"
            />
            <StatCard
              label="Total Orders"
              value={String(stats?.totalOrders ?? 0)}
              icon={Package}
              accentColor="blue"
            />
            <StatCard
              label="Total Products"
              value={String(stats?.totalProducts ?? 0)}
              icon={ShoppingBag}
              accentColor="amber"
            />
          </>
        )}
      </div>

      {/* Analytics Dashboard */}
      <AnalyticsDashboard />

      {/* Quick Links */}
      <DashboardQuickLinks
        menuItems={ADMIN_MENU}
        excludeHref="/admin"
        descriptions={ADMIN_DESCRIPTIONS}
      />
    </div>
  );
}
