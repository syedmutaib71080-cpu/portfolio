import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ProjectsManager,
  type AdminProjectRow,
} from "@/components/admin/ProjectsManager";

export default async function AdminProjectsPage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let projects: AdminProjectRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true });
    projects = (data as AdminProjectRow[]) ?? [];
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-6">
        <header className="space-y-1 hairline-b pb-5">
          <p className="font-mono text-[12px] text-ink-muted">CMS / Projects</p>
          <h1 className="text-[24px] font-medium text-ink">Manage projects</h1>
        </header>
        <ProjectsManager projects={projects} />
      </div>
    </AdminShell>
  );
}
