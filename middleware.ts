import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getConfiguredAdminEmail, isSupabaseConfigured } from "@/lib/supabase/config";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");
  const isLoginPage = pathname === "/admin/login";

  if (!isAdminRoute && !isAdminApi) {
    return NextResponse.next();
  }

  function withSecurityHeaders(res: NextResponse): NextResponse {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store, max-age=0");
    return res;
  }

  const response = withSecurityHeaders(
    NextResponse.next({
      request: { headers: request.headers },
    })
  );

  // Fail closed on API routes if Supabase/ADMIN_EMAIL is not configured
  if (!isSupabaseConfigured() || !getConfiguredAdminEmail()) {
    if (isAdminApi) {
      return withSecurityHeaders(
        NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      );
    }
    // Allow /admin/login to render setup instructions when unconfigured
    if (!isLoginPage) {
      const loginUrl = new URL("/admin/login", request.url);
      return withSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminEmail = getConfiguredAdminEmail();
  const isAuthorized = Boolean(
    user?.email &&
      adminEmail &&
      user.email.toLowerCase() === adminEmail &&
      user.app_metadata?.role === "admin"
  );

  if (isAdminApi && !isAuthorized) {
    return withSecurityHeaders(
      NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    );
  }

  if (isAdminRoute && !isLoginPage && !isAuthorized) {
    const loginUrl = new URL("/admin/login", request.url);
    return withSecurityHeaders(NextResponse.redirect(loginUrl));
  }

  if (isLoginPage && isAuthorized) {
    const dashboardUrl = new URL("/admin", request.url);
    return withSecurityHeaders(NextResponse.redirect(dashboardUrl));
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
