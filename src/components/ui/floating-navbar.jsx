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
      <div className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-black/70 px-2 py-1.5 shadow-lg shadow-black/20 backdrop-blur-md">
        {/* Nav items container */}
        <div className="flex items-center gap-1">
          {navItems.map((navItem, idx) => (
            <Link
              key={`link-${idx}`}
              href={navItem.link}
              className="relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hidden sm:block">{navItem.name}</span>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="h-5 w-px bg-white/10" />

        {/* CTA Button */}
        {hydrated && session ? (
          <button
            onClick={logout}
            className="relative rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-all hover:bg-neutral-100 hover:shadow-lg hover:shadow-white/20"
          >
            <span>Logout</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="relative rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-all hover:bg-neutral-100 hover:shadow-lg hover:shadow-white/20"
          >
            <span>Login</span>
          </Link>
        )}
      </div>
    </div>
  );
};
