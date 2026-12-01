"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  deleteWebsiteAction,
  upsertWebsiteAction,
  type ActionState,
} from "@/app/admin/actions";

export interface AdminWebsiteRow {
  id: string;
  name: string;
  description: string;
  context: string | null;
  preview_image_url: string | null;
  live_url: string | null;
  tech_stack: string[];
  is_featured: boolean;
  display_order: number;
  is_visible: boolean;
}

export function WebsitesManager({
  websites,
}: {
  websites: AdminWebsiteRow[];
}) {
  const [editing, setEditing] = useState<AdminWebsiteRow | null>(null);
  const [state, formAction, pending] = useActionState<
    ActionState | null,
    FormData
  >(upsertWebsiteAction, null);
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeleteMsg(null);
    const res = await deleteWebsiteAction(id);
    setDeleteMsg(res.message);
    if (editing?.id === id) setEditing(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[14px] text-ink-secondary">
          {websites.length} {websites.length === 1 ? "website" : "websites"}
        </p>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-raised px-3 text-[13px] font-medium text-ink hairline-border"
        >
          <Plus size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>New website</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="divide-y divide-[var(--hairline)] rounded-[12px] bg-plate hairline-border lg:col-span-5">
          {websites.length === 0 ? (
            <p className="p-5 text-[14px] text-ink-muted">
              No websites added yet.
            </p>
          ) : (
            websites.map((w) => (
              <div
                key={w.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <button
                  type="button"
                  onClick={() => setEditing(w)}
                  className="flex-1 text-left"
                >
                  <p className="text-[14px] font-medium text-ink">{w.name}</p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    #{w.display_order} · {w.is_visible ? "Visible" : "Hidden"}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(w.id)}
                  aria-label={`Delete ${w.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted hover:bg-raised hover:text-negative"
                >
                  <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        <form
          key={editing?.id ?? "new"}
          action={formAction}
          className="space-y-4 rounded-[16px] bg-plate p-6 hairline-border lg:col-span-7"
        >
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <h2 className="text-[16px] font-medium text-ink">
            {editing ? `Edit: ${editing.name}` : "Add website"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">Name</label>
              <input
                name="name"
                required
                defaultValue={editing?.name ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Context (optional)
              </label>
              <input
                name="context"
                defaultValue={editing?.context ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-medium text-ink">
              Description
            </label>
            <textarea
              name="description"
              required
              rows={2}
              defaultValue={editing?.description ?? ""}
              className="w-full rounded-[8px] bg-page p-3 text-[14px] hairline-border"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Live URL
              </label>
              <input
                name="live_url"
                defaultValue={editing?.live_url ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Preview image URL
              </label>
              <input
                name="preview_image_url"
                defaultValue={editing?.preview_image_url ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">Order</label>
              <input
                name="display_order"
                type="number"
                min={0}
                defaultValue={editing?.display_order ?? 0}
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[13px] hairline-border"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-medium text-ink">
              Tech stack (comma-separated)
            </label>
            <input
              name="tech_stack"
              defaultValue={editing?.tech_stack.join(", ") ?? ""}
              className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="inline-flex items-center gap-2 text-[14px] text-ink">
              <input
                type="checkbox"
                name="is_featured"
                defaultChecked={editing?.is_featured ?? false}
              />
              <span>Featured</span>
            </label>
            <label className="inline-flex items-center gap-2 text-[14px] text-ink">
              <input
                type="checkbox"
                name="is_visible"
                defaultChecked={editing?.is_visible ?? true}
              />
              <span>Visible</span>
            </label>
          </div>

          {(state || deleteMsg) && (
            <p
              role="status"
              className={`text-[13px] ${
                state && !state.ok ? "text-negative" : "text-positive"
              }`}
            >
              {state?.message ?? deleteMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-10 items-center rounded-[8px] bg-ink px-5 text-[14px] font-medium text-plate hover:bg-ink/90 disabled:opacity-50"
          >
            {pending ? "Saving..." : editing ? "Update website" : "Add website"}
          </button>
        </form>
      </div>
    </div>
  );
}
