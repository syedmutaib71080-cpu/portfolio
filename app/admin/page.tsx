import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminOverviewPage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let projectCount = 0;
  let websiteCount = 0;
  let skillCount = 0;

  if (supabase) {
    const [p, w, s] = await Promise.all([
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("websites").select("id", { count: "exact", head: true }),
      supabase.from("skills").select("id", { count: "exact", head: true }),
    ]);
    projectCount = p.count ?? 0;
    websiteCount = w.count ?? 0;
    skillCount = s.count ?? 0;
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-8">
        <header className="space-y-2 hairline-b pb-6">
          <p className="font-mono text-[12px] text-ink-muted">Overview</p>
          <h1 className="text-[28px] font-medium text-ink">
            Portfolio content management
          </h1>
          <p className="text-[14px] text-ink-secondary">
            Manage projects, websites, skills, profile copy, and uploaded media.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Projects", count: projectCount, href: "/admin/projects" },
            { label: "Websites", count: websiteCount, href: "/admin/websites" },
            { label: "Skills", count: skillCount, href: "/admin/skills" },
          ].map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-[12px] bg-plate p-5 hairline-border transition-colors duration-150 hover:bg-raised"
            >
              <p className="text-[13px] text-ink-secondary">{stat.label}</p>
              <p className="mt-2 font-mono text-[28px] font-medium text-ink tabular">
                {stat.count}
              </p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/admin/profile"
            className="flex items-center justify-between rounded-[12px] bg-plate p-5 hairline-border hover:bg-raised"
          >
            <div>
              <p className="text-[15px] font-medium text-ink">
                Profile, About &amp; Contact
              </p>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Edit homepage headline, About narrative, WhatsApp &amp; Instagram.
              </p>
            </div>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <Link
            href="/admin/media"
            className="flex items-center justify-between rounded-[12px] bg-plate p-5 hairline-border hover:bg-raised"
          >
            <div>
              <p className="text-[15px] font-medium text-ink">
                Media library
              </p>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Upload validated PNG, JPEG, WebP, or AVIF assets (max 5 MB).
              </p>
            </div>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
