"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import { menuTransition } from "@/lib/motion";

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/websites", label: "Websites" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#07080a]/80 backdrop-blur-md hairline-b">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          data-cursor="home"
          className="inline-flex items-center gap-2.5 text-[15px] font-medium leading-none text-ink transition-colors duration-150 hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span>Syed Mutaib</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item, idx) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-cursor="open"
                className={`inline-flex h-9 items-center gap-2 rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
                  isActive
                    ? "bg-raised font-medium text-ink hairline-border"
                    : "font-normal text-ink-secondary hover:bg-raised/60 hover:text-ink"
                }`}
              >
                <span className="font-mono text-[11px] text-ink-muted tabular">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 items-center gap-2 rounded-[8px] px-3 text-[14px] font-medium text-ink hairline-border bg-plate transition-colors duration-150 hover:bg-raised md:hidden"
        >
          {mobileOpen ? (
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
          )}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={menuTransition}
            className="hairline-t bg-plate/95 backdrop-blur-md px-6 py-5 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex h-11 items-center justify-between rounded-[8px] px-3 text-[15px] transition-colors duration-150 ${
                      isActive
                        ? "bg-raised font-medium text-ink hairline-border"
                        : "text-ink-secondary hover:bg-raised/60 hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[12px] text-ink-muted tabular">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 flex items-center justify-between hairline-t pt-4 text-[13px] text-ink-muted">
              <span>Direct contact</span>
              <Link
                href="/contact"
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                WhatsApp &amp; Instagram
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
