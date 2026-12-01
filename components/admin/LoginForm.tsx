"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { loginAdminAction, type ActionState } from "@/app/admin/actions";

export function LoginForm({ isConfigured }: { isConfigured: boolean }) {
  const [state, formAction, pending] = useActionState<
    ActionState | null,
    FormData
  >(loginAdminAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="admin-email"
          className="block text-[13px] font-medium text-ink"
        >
          Admin email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={!isConfigured || pending}
          className="h-11 w-full rounded-[8px] bg-page px-3 text-[14px] text-ink hairline-border focus:outline-2 focus:outline-accent disabled:opacity-50"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="admin-password"
          className="block text-[13px] font-medium text-ink"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={!isConfigured || pending}
          className="h-11 w-full rounded-[8px] bg-page px-3 text-[14px] text-ink hairline-border focus:outline-2 focus:outline-accent disabled:opacity-50"
          placeholder="Enter password"
        />
      </div>

      {state && !state.ok && (
        <p role="alert" className="text-[13px] text-negative">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={!isConfigured || pending}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-ink px-4 text-[14px] font-medium text-plate transition-colors duration-150 hover:bg-ink/90 disabled:opacity-50"
      >
        <Lock size={15} strokeWidth={1.5} aria-hidden="true" />
        <span>{pending ? "Signing in..." : "Sign in"}</span>
      </button>
    </form>
  );
}
