import { redirect } from "next/navigation";
import { getConfiguredAdminEmail, isSupabaseConfigured } from "./config";
import { createSupabaseServerClient } from "./server";

export interface AdminUser {
  id: string;
  email: string;
}

export type AdminAuthResult =
  | { ok: true; user: AdminUser }
  | {
      ok: false;
      reason: "not_configured" | "unauthenticated" | "forbidden";
    };

/**
 * Server-side authorization check.
 * Uses supabase.auth.getUser() (verified against Supabase Auth server, never trusting raw cookies)
 * and verifies against the server-only ADMIN_EMAIL allowlist.
 */
export async function checkAdminAuth(): Promise<AdminAuthResult> {
  if (!isSupabaseConfigured()) {
    return { ok: false, reason: "not_configured" };
  }

  const adminEmail = getConfiguredAdminEmail();
  if (!adminEmail) {
    return { ok: false, reason: "not_configured" };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, reason: "not_configured" };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    return { ok: false, reason: "unauthenticated" };
  }

  if (user.email.toLowerCase() !== adminEmail) {
    return { ok: false, reason: "forbidden" };
  }

  // Reconcile with PostgreSQL RLS (public.is_portfolio_admin) which requires app_metadata.role = 'admin'
  if (user.app_metadata?.role !== "admin") {
    return { ok: false, reason: "forbidden" };
  }

  return {
    ok: true,
    user: {
      id: user.id,
      email: user.email,
    },
  };
}

/**
 * Guard for Server Components in /admin/*. Redirects to /admin/login if unauthorized.
 */
export async function requireAdminOrRedirect(): Promise<AdminUser> {
  const result = await checkAdminAuth();
  if (!result.ok) {
    redirect("/admin/login");
  }
  return result.user;
}

/**
 * Guard for Server Actions & Route Handlers. Throws an explicit error if unauthorized.
 */
export async function requireAdminOrThrow(): Promise<AdminUser> {
  const result = await checkAdminAuth();
  if (!result.ok) {
    if (result.reason === "not_configured") {
      throw new Error("CMS backend is not configured.");
    }
    throw new Error("Unauthorized");
  }
  return result.user;
}
