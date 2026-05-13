"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const adminNavItems = [
  { label: "Overview", href: "/admin" },
  { label: "Applications", href: "/admin/applications" },
  { label: "Manage Roles", href: "/admin/manage-roles" },
  { label: "Next Steps", href: "/admin/next-steps" },
];

type AdminShellProps = {
  children: ReactNode;
};

export function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#070706] text-[#f4ead8] lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="border-b border-white/10 bg-[#050504] lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-6 px-5 py-5 sm:px-6 lg:px-6 lg:py-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d8b46a]">
              Clan Investment
            </p>
            <h1 className="mt-3 text-2xl font-semibold leading-tight text-[#fff7ea]">
              HR Admin
            </h1>
          </div>

          <nav
            aria-label="Admin navigation"
            className="flex gap-2 overflow-x-auto pb-2 lg:grid lg:overflow-visible lg:pb-0"
          >
            {adminNavItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-10 shrink-0 items-center rounded-lg border px-4 text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504] ${
                    isActive
                      ? "border-[#d8b46a] bg-[#d8b46a] text-[#090806]"
                      : "border-white/10 text-stone-300 hover:border-[#d8b46a] hover:bg-[#d8b46a]/10 hover:text-[#f0d99d]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden flex-1 lg:block" />

          <Link
            href="/"
            className="inline-flex h-11 w-fit items-center justify-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-stone-200 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050504] lg:w-full"
          >
            View careers page
          </Link>
        </div>
      </aside>

      <main className="px-5 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}
