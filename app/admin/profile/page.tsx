import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { HOME_CONTENT } from "@/lib/data/home";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ProfileForm,
  type AdminProfileRow,
} from "@/components/admin/ProfileForm";

export default async function AdminProfilePage() {
  const admin = await requireAdminOrRedirect();
  const supabase = await createSupabaseServerClient();

  let profile: AdminProfileRow = {
    name: "Syed Mutaib",
    headline: HOME_CONTENT.headline,
    intro: HOME_CONTENT.intro,
    about_heading: "The journey so far",
    about_body: "",
    featured_project_slug: "localfit",
    whatsapp_url: null,
    whatsapp_display: null,
    instagram_url: null,
    instagram_display: null,
    contact_email: null,
  };

  if (supabase) {
    const { data } = await supabase
      .from("site_profile")
      .select("*")
      .eq("id", "singleton")
      .maybeSingle();
    if (data) {
      profile = data as AdminProfileRow;
    }
  }

  return (
    <AdminShell adminEmail={admin.email}>
      <div className="space-y-6">
        <header className="space-y-1 hairline-b pb-5">
          <p className="font-mono text-[12px] text-ink-muted">
            CMS / Profile &amp; Home
          </p>
          <h1 className="text-[24px] font-medium text-ink">
            Profile, About &amp; Contact
          </h1>
        </header>
        <ProfileForm profile={profile} />
      </div>
    </AdminShell>
  );
}
