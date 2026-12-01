import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { getConfiguredAdminEmail, isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  const configured = isSupabaseConfigured() && Boolean(getConfiguredAdminEmail());

  return (
    <div className="mx-auto flex min-h-[calc(100svh-140px)] max-w-[440px] flex-col justify-center px-6 py-12">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex h-9 items-center gap-1.5 text-[13px] text-ink-secondary hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
      </div>

      <div className="rounded-[16px] bg-plate p-6 hairline-border shadow-[var(--shadow-sm)] space-y-6">
        <div className="space-y-1.5 hairline-b pb-4">
          <p className="font-mono text-[12px] text-ink-muted">
            Private access only
          </p>
          <h1 className="text-[22px] font-medium text-ink">
            Portfolio admin sign in
          </h1>
          <p className="text-[13px] leading-5 text-ink-secondary">
            Public registration is disabled. Only the authorized owner account
            can access the CMS.
          </p>
        </div>

        {!configured && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-[10px] bg-raised p-3.5 text-[13px] leading-5 text-ink-secondary hairline-border"
          >
            <ShieldAlert
              size={16}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-medium text-ink">Supabase setup required</p>
              <p className="mt-0.5 break-words">
                Set <code className="break-all font-mono text-[12px]">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code className="break-all font-mono text-[12px]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code className="break-all font-mono text-[12px]">ADMIN_EMAIL</code> in{" "}
                <code className="break-all font-mono text-[12px]">.env.local</code>, and run{" "}
                <code className="break-all font-mono text-[12px]">supabase/migrations/001_initial_cms.sql</code>.
              </p>
            </div>
          </div>
        )}

        <LoginForm isConfigured={configured} />
      </div>
    </div>
  );
}
