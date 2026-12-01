"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ArrowUpRight, Plus, Trash2 } from "lucide-react";
import {
  deleteProjectAction,
  upsertProjectAction,
  type ActionState,
} from "@/app/admin/actions";
import { PROJECT_CATEGORY_VALUES } from "@/lib/validation/cms";

export interface AdminProjectRow {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  detailed_description: string;
  category: string;
  tags: string[];
  status: string;
  date_label: string;
  cover_image_url: string | null;
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  problem_text: string;
  approach_text: string;
  challenges_text: string;
  limitations_text: string;
  is_featured: boolean;
  display_order: number;
  is_published: boolean;
}

export function ProjectsManager({
  projects,
}: {
  projects: AdminProjectRow[];
}) {
  const [editing, setEditing] = useState<AdminProjectRow | null>(null);
  const [state, formAction, pending] = useActionState<
    ActionState | null,
    FormData
  >(upsertProjectAction, null);
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeleteMsg(null);
    const res = await deleteProjectAction(id);
    setDeleteMsg(res.message);
    if (editing?.id === id) setEditing(null);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[14px] text-ink-secondary">
          {projects.length} {projects.length === 1 ? "project" : "projects"} in
          database
        </p>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-raised px-3 text-[13px] font-medium text-ink hairline-border hover:bg-raised/80"
        >
          <Plus size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>New project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Existing Projects List */}
        <div className="divide-y divide-[var(--hairline)] rounded-[12px] bg-plate hairline-border lg:col-span-5">
          {projects.length === 0 ? (
            <p className="p-5 text-[14px] text-ink-muted">
              No database projects yet. Create one using the form.
            </p>
          ) : (
            projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <button
                  type="button"
                  onClick={() => setEditing(p)}
                  className="flex-1 text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] text-ink-muted tabular">
                      #{p.display_order}
                    </span>
                    <span className="text-[14px] font-medium text-ink">
                      {p.title}
                    </span>
                    {p.is_featured && (
                      <span className="rounded-[4px] bg-raised px-1.5 py-0.5 font-mono text-[11px] text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    /{p.slug} · {p.is_published ? "Published" : "Draft"}
                  </p>
                </button>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/work/${p.slug}`}
                    target="_blank"
                    aria-label={`Preview ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted hover:bg-raised hover:text-ink"
                  >
                    <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    aria-label={`Delete ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted hover:bg-raised hover:text-negative"
                  >
                    <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Create / Edit Form */}
        <form
          key={editing?.id ?? "new"}
          action={formAction}
          className="space-y-4 rounded-[16px] bg-plate p-6 hairline-border lg:col-span-7"
        >
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <h2 className="text-[16px] font-medium text-ink">
            {editing ? `Edit: ${editing.title}` : "Create project"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">Title</label>
              <input
                name="title"
                required
                defaultValue={editing?.title ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">Slug</label>
              <input
                name="slug"
                required
                defaultValue={editing?.slug ?? ""}
                placeholder="localfit"
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[13px] hairline-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Category
              </label>
              <select
                name="category"
                defaultValue={editing?.category ?? "Products"}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              >
                {PROJECT_CATEGORY_VALUES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">Status</label>
              <input
                name="status"
                defaultValue={editing?.status ?? "In progress"}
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
              Short description
            </label>
            <textarea
              name="short_description"
              required
              rows={2}
              defaultValue={editing?.short_description ?? ""}
              className="w-full rounded-[8px] bg-page p-3 text-[14px] hairline-border"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-medium text-ink">
              Detailed overview
            </label>
            <textarea
              name="detailed_description"
              rows={3}
              defaultValue={editing?.detailed_description ?? ""}
              className="w-full rounded-[8px] bg-page p-3 text-[14px] hairline-border"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Tags (comma-separated)
              </label>
              <input
                name="tags"
                defaultValue={editing?.tags.join(", ") ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 text-[14px] hairline-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-[13px] font-medium text-ink">
                Cover image URL
              </label>
              <input
                name="cover_image_url"
                defaultValue={editing?.cover_image_url ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
              />
            </div>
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
                GitHub URL
              </label>
              <input
                name="github_url"
                defaultValue={editing?.github_url ?? ""}
                className="h-10 w-full rounded-[8px] bg-page px-3 font-mono text-[12px] hairline-border"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1">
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
                name="is_published"
                defaultChecked={editing?.is_published ?? false}
              />
              <span>Published</span>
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
            {pending ? "Saving..." : editing ? "Update project" : "Create project"}
          </button>
        </form>
      </div>
    </div>
  );
}
