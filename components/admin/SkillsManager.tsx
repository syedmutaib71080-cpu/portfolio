"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  deleteSkillAction,
  upsertSkillAction,
  type ActionState,
} from "@/app/admin/actions";

export interface AdminSkillRow {
  id: string;
  name: string;
  category: string;
  description: string | null;
  proficiency_label: string | null;
  display_order: number;
  is_visible: boolean;
}

export function SkillsManager({ skills }: { skills: AdminSkillRow[] }) {
  const [editing, setEditing] = useState<AdminSkillRow | null>(null);
  const [state, formAction, pending] = useActionState<
    ActionState | null,
    FormData
  >(upsertSkillAction, null);
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeleteMsg(null);
    const res = await deleteSkillAction(id);
    setDeleteMsg(res.message);
    if (editing?.id === id) setEditing(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[14px] text-ink-secondary">
          {skills.length} {skills.length === 1 ? "skill" : "skills"}
        </p>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-raised px-3 text-[13px] font-medium text-ink hairline-border"
        >
          <Plus size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>New skill</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="divide-y divide-[var(--hairline)] rounded-[12px] bg-plate hairline-border lg:col-span-5">
          {skills.length === 0 ? (
            <p className="p-5 text-[14px] text-ink-muted">
              No skills added yet.
            </p>
          ) : (
            skills.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <button
                  type="button"
                  onClick={() => setEditing(s)}
                  className="flex-1 text-left"
                >
                  <p className="text-[14px] font-medium text-ink">{s.name}</p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {s.category} · #{s.display_order} ·{" "}
                    {s.is_visible ? "Visible" : "Hidden"}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(s.id)}
                  aria-label={`Delete ${s.name}`}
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
            {editing ? `Edit: ${editing.name}` : "Add skill"}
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
                Category
              </label>
              <input
                name="category"
                required
                defaultValue={editing?.category ?? "Software"}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Optional label (no percentages)
              </label>
              <input
                name="proficiency_label"
                defaultValue={editing?.proficiency_label ?? ""}
                placeholder="e.g. Primary, Exploring"
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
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
              Optional description
            </label>
            <input
              name="description"
              defaultValue={editing?.description ?? ""}
              className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-[14px] text-ink">
            <input
              type="checkbox"
              name="is_visible"
              defaultChecked={editing?.is_visible ?? true}
            />
            <span>Visible on public About page</span>
          </label>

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
            {pending ? "Saving..." : editing ? "Update skill" : "Add skill"}
          </button>
        </form>
      </div>
    </div>
  );
}
