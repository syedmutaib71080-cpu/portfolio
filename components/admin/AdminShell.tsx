"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Cpu,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCheck,
  X,
} from "lucide-react";
import { logoutAdminAction } from "@/app/admin/actions";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/websites", label: "Websites", icon: Globe },
  { href: "/admin/skills", label: "Skills", icon: Cpu },
  { href: "/admin/profile", label: "Profile & Home", icon: UserCheck },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
] as const;

interface AdminShellProps {
  adminEmail: string;
  children: ReactNode;
}

export function AdminShell({ adminEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navList = (
    <nav aria-label="Admin navigation" className="flex flex-col gap-1">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active =
          "exact" in item && item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex h-9 items-center gap-2.5 rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
              active
                ? "bg-raised font-medium text-ink"
                : "text-ink-secondary hover:bg-raised/60 hover:text-ink"
            }`}
          >
            <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-svh bg-page text-ink md:flex">
      {/* Desktop 240px Sidebar */}
      <aside className="hidden w-[240px] shrink-0 flex-col justify-between bg-plate p-4 hairline-border border-y-0 border-l-0 md:flex">
        <div className="space-y-6">
          <div className="px-2 pt-2">
            <p className="font-mono text-[12px] text-ink-muted">
              Private CMS
            </p>
            <p className="mt-1 text-[15px] font-medium text-ink">
              Syed Mutaib
            </p>
          </div>

          {navList}
        </div>

        <div className="space-y-3 hairline-t pt-4">
          <p className="truncate px-2 font-mono text-[11px] text-ink-muted">
            {adminEmail}
          </p>
          <Link
            href="/"
            className="flex h-9 items-center justify-between rounded-[8px] px-3 text-[13px] text-ink-secondary hover:bg-raised hover:text-ink"
          >
            <span>Public site</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <form action={logoutAdminAction}>
            <button
              type="submit"
              className="flex h-9 w-full items-center gap-2 rounded-[8px] px-3 text-[13px] text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink"
            >
              <LogOut size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="flex h-14 items-center justify-between bg-plate px-4 hairline-b md:hidden">
        <span className="text-[15px] font-medium text-ink">Private CMS</span>
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-expanded={mobileOpen}
          aria-label="Toggle admin menu"
          className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-raised px-3 text-[13px] font-medium text-ink hairline-border"
        >
          {mobileOpen ? (
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
          )}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="bg-plate p-4 hairline-b space-y-4 md:hidden">
          {navList}
          <div className="flex items-center justify-between hairline-t pt-3">
            <Link
              href="/"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink"
            >
              Public site
            </Link>
            <form action={logoutAdminAction}>
              <button
                type="submit"
                className="text-[13px] font-medium text-ink hover:underline"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 px-6 py-8 md:px-8 md:py-10">
        <div className="mx-auto max-w-[1120px]">{children}</div>
      </div>
    </div>
  );
}
