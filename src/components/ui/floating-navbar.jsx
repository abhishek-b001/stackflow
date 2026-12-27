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
      <div className="flex items-center justify-center gap-2 rounded-full border border-white/80 bg-white/75 px-2 py-1.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 backdrop-blur-2xl [font-family:var(--font-inter)]">
        {/* Nav items container */}
        <div className="flex items-center gap-1">
          {navItems.map((navItem, idx) => (
            <Link
              key={`link-${idx}`}
              href={navItem.link}
              className="relative flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium !text-slate-600 transition-colors duration-200 hover:bg-blue-50/80 hover:!text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hidden sm:block">{navItem.name}</span>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="h-5 w-px bg-slate-200/80" />

        {/* CTA Button */}
        {hydrated && session ? (
          <button
            onClick={logout}
            className="relative rounded-full !bg-gradient-to-r !from-blue-600 !to-indigo-600 px-4 py-2 text-sm font-medium !text-white shadow-md shadow-blue-600/20 transition-colors duration-200 hover:!from-blue-700 hover:!to-indigo-700 hover:shadow-lg hover:shadow-blue-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
          >
            <span>Logout</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="relative rounded-full !bg-gradient-to-r !from-blue-600 !to-indigo-600 px-4 py-2 text-sm font-medium !text-white shadow-md shadow-blue-600/20 transition-colors duration-200 hover:!from-blue-700 hover:!to-indigo-700 hover:shadow-lg hover:shadow-blue-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
          >
            <span>Login</span>
          </Link>
        )}
      </div>
    </div>
  );
};
