"use client";
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/Auth";

export const FloatingNav = ({ navItems, className }) => {
  const { session, hydrated, logout } = useAuthStore();

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-6 z-[5000] mx-auto flex max-w-fit items-center justify-center",
        className,
      )}
    >
      <div className="flex items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-2 py-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-md">
        {/* Nav items container */}
        <div className="flex items-center gap-1">
          {navItems.map((navItem, idx) => (
            <Link
              key={`link-${idx}`}
              href={navItem.link}
              className="relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium !text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hidden sm:block">{navItem.name}</span>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="h-5 w-px bg-slate-200" />

        {/* CTA Button */}
        {hydrated && session ? (
          <button
            onClick={logout}
            className="relative rounded-full !bg-blue-600 px-4 py-2 text-sm font-medium !text-white transition-all hover:!bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span>Logout</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="relative rounded-full !bg-blue-600 px-4 py-2 text-sm font-medium !text-white transition-all hover:!bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span>Login</span>
          </Link>
        )}
      </div>
    </div>
  );
};
