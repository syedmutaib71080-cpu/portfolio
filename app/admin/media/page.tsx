import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  MediaManager,
  type MediaObjectItem,
} from "@/components/admin/MediaManager";

export default async function AdminMediaPage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let items: MediaObjectItem[] = [];
  if (supabase) {
    const { data } = await supabase.storage
      .from("portfolio-media")
      .list("uploads", { limit: 100, sortBy: { column: "created_at", order: "desc" } });

    if (data) {
      items = data
        .filter((f) => f.name && !f.name.startsWith("."))
        .map((f) => {
          const path = `uploads/${f.name}`;
          const {
            data: { publicUrl },
          } = supabase.storage.from("portfolio-media").getPublicUrl(path);
          return { name: f.name, path, url: publicUrl };
        });
    }
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-6">
        <header className="space-y-1 hairline-b pb-5">
          <p className="font-mono text-[12px] text-ink-muted">CMS / Media</p>
          <h1 className="text-[24px] font-medium text-ink">Media library</h1>
        </header>
        <MediaManager initialItems={items} />
      </div>
    </AdminShell>
  );
}
