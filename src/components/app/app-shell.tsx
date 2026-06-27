"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MenuIcon } from "@/components/ui/icons";
import { navItems } from "./nav-items";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link className="pixel-regular text-sm text-ink" href="/">
            MY BOOK LIBRARY_
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  className={cn(
                    "pixel-regular inline-flex min-h-10 items-center gap-2 border px-3 text-xs transition-colors",
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-transparent text-ink hover:border-line hover:bg-panel"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            aria-label="Open navigation"
            className="inline-flex h-10 w-10 items-center justify-center border border-line lg:hidden"
            type="button"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {children}
      </main>

      <nav
        aria-label="Mobile primary"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white lg:hidden"
      >
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              aria-label={item.label}
              className={cn(
                "flex h-16 flex-col items-center justify-center gap-1 text-[10px]",
                active ? "text-accent" : "text-ink"
              )}
              href={item.href}
              key={item.href}
            >
              <Icon size={20} />
              <span className="pixel-regular">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
