"use client";

import { User } from "firebase/auth";
import { Mail, Calendar, Shield } from "lucide-react";
import { formatDate } from "@/lib/utils/date";
import type { DbUser } from "@/lib/types/user";

interface AccountInfoCardProps {
  user: User | null;
  dbUser: DbUser | null;
}

/** Displays user info — email, member since, role badge */
export function AccountInfoCard({ user, dbUser }: AccountInfoCardProps) {
  const memberSince = formatDate(dbUser?.createdAt, "month-year");

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <h2 className="text-sm font-semibold text-slate-900 mb-4">
        Account Information
      </h2>

      <div className="grid sm:grid-cols-3 gap-4">
        {/* Email */}
        <div className="min-w-0">
          <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            Email
          </p>
          <p className="text-sm font-medium text-slate-900 truncate">
            {user?.email || "—"}
          </p>
        </div>

        {/* Member Since */}
        <div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            Member Since
          </p>
          <p className="text-sm font-medium text-slate-900">{memberSince}</p>
        </div>

        {/* Role */}
        <div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
            <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            Role
          </p>
          <span
            className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full ${
              dbUser?.role === "admin"
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {dbUser?.role === "admin" ? "Admin" : "Customer"}
          </span>
        </div>
      </div>
    </div>
  );
}
