"use client";

import { useActionState } from "react";
import { updateProfileAction, type ActionState } from "@/app/admin/actions";

export interface AdminProfileRow {
  name: string;
  headline: string;
  intro: string;
  about_heading: string;
  about_body: string;
  featured_project_slug: string | null;
  whatsapp_url: string | null;
  whatsapp_display: string | null;
  instagram_url: string | null;
  instagram_display: string | null;
  contact_email: string | null;
}

export function ProfileForm({ profile }: { profile: AdminProfileRow }) {
  const [state, formAction, pending] = useActionState<
    ActionState | null,
    FormData
  >(updateProfileAction, null);

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-[16px] bg-plate p-6 hairline-border"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">Name</label>
          <input
            name="name"
            required
            defaultValue={profile.name}
            className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            Featured project slug
          </label>
          <input
            name="featured_project_slug"
            defaultValue={profile.featured_project_slug ?? "localfit"}
            className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[13px] hairline-border"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[13px] font-medium text-ink">
          Homepage headline
        </label>
        <input
          name="headline"
          required
          defaultValue={profile.headline}
          className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[13px] font-medium text-ink">
          Homepage introduction
        </label>
        <textarea
          name="intro"
          rows={2}
          defaultValue={profile.intro}
          className="w-full rounded-[8px] bg-page p-3 text-[14px] hairline-border"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[13px] font-medium text-ink">
          About heading
        </label>
        <input
          name="about_heading"
          defaultValue={profile.about_heading}
          className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[13px] font-medium text-ink">
          About journey (paragraphs separated by blank lines)
        </label>
        <textarea
          name="about_body"
          rows={5}
          defaultValue={profile.about_body}
          className="w-full rounded-[8px] bg-page p-3 text-[14px] hairline-border"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 hairline-t pt-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            WhatsApp URL (https://wa.me/...)
          </label>
          <input
            name="whatsapp_url"
            defaultValue={profile.whatsapp_url ?? ""}
            className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            WhatsApp display label
          </label>
          <input
            name="whatsapp_display"
            defaultValue={profile.whatsapp_display ?? ""}
            className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            Instagram URL
          </label>
          <input
            name="instagram_url"
            defaultValue={profile.instagram_url ?? ""}
            className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            Instagram handle
          </label>
          <input
            name="instagram_display"
            defaultValue={profile.instagram_display ?? ""}
            className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[13px] font-medium text-ink">
            Contact email (optional)
          </label>
          <input
            name="contact_email"
            type="email"
            defaultValue={profile.contact_email ?? ""}
            className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
          />
        </div>
      </div>

      {state && (
        <p
          role="status"
          className={`text-[13px] ${
            state.ok ? "text-positive" : "text-negative"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center rounded-[8px] bg-ink px-5 text-[14px] font-medium text-plate hover:bg-ink/90 disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save profile & homepage"}
      </button>
    </form>
  );
}
