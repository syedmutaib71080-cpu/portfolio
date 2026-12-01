import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  SkillsManager,
  type AdminSkillRow,
} from "@/components/admin/SkillsManager";

export default async function AdminSkillsPage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let skills: AdminSkillRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("skills")
      .select("*")
      .order("display_order", { ascending: true });
    skills = (data as AdminSkillRow[]) ?? [];
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-6">
        <header className="space-y-1 hairline-b pb-5">
          <p className="font-mono text-[12px] text-ink-muted">CMS / Skills</p>
          <h1 className="text-[24px] font-medium text-ink">Manage skills</h1>
        </header>
        <SkillsManager skills={skills} />
      </div>
    </AdminShell>
  );
}
