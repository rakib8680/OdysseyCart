"use client";

import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accentColor?: "emerald" | "blue" | "amber";
}

const accentTextStyles = {
  emerald: "text-emerald-600",
  blue: "text-slate-500",
  amber: "text-slate-500",
};

/** Reusable stat card — label, inline icon, and tabular formatted value */
export function StatCard({
  label,
  value,
  icon: Icon,
  accentColor = "emerald",
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <Icon className={cn("w-4 h-4 shrink-0", accentTextStyles[accentColor])} />
      </div>
      <p className="text-2xl font-bold text-slate-900 tabular-nums">{value}</p>
    </div>
  );
}
