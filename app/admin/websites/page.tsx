import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  WebsitesManager,
  type AdminWebsiteRow,
} from "@/components/admin/WebsitesManager";

export default async function AdminWebsitesPage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let websites: AdminWebsiteRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("websites")
      .select("*")
      .order("display_order", { ascending: true });
    websites = (data as AdminWebsiteRow[]) ?? [];
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-6">
        <header className="space-y-1 hairline-b pb-5">
          <p className="font-mono text-[12px] text-ink-muted">CMS / Websites</p>
          <h1 className="text-[24px] font-medium text-ink">Manage websites</h1>
        </header>
        <WebsitesManager websites={websites} />
      </div>
    </AdminShell>
  );
}
