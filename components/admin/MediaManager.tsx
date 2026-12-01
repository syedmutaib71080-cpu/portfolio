"use client";

import Image from "next/image";
import { useState } from "react";
import { Copy, Trash2, Upload } from "lucide-react";
import { deleteMediaAction } from "@/app/admin/actions";

export interface MediaObjectItem {
  name: string;
  path: string;
  url: string;
}

export function MediaManager({
  initialItems,
}: {
  initialItems: MediaObjectItem[];
}) {
  const [items, setItems] = useState<MediaObjectItem[]>(initialItems);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        path?: string;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.path || !json.url) {
        setStatus(json.error ?? "Upload failed.");
      } else {
        setItems((prev) => [
          { name: json.path!, path: json.path!, url: json.url! },
          ...prev,
        ]);
        setStatus("Uploaded successfully.");
      }
    } catch {
      setStatus("Network error during upload.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleDelete(path: string) {
    const res = await deleteMediaAction(path);
    setStatus(res.message);
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.path !== path));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] bg-plate p-5 hairline-border">
        <div>
          <p className="text-[14px] font-medium text-ink">Upload image</p>
          <p className="text-[13px] text-ink-secondary">
            PNG, JPEG, WebP, or AVIF up to 5 MB (validated by magic bytes).
          </p>
        </div>

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[8px] bg-ink px-4 text-[13px] font-medium text-plate hover:bg-ink/90">
          <Upload size={15} strokeWidth={1.5} aria-hidden="true" />
          <span>{uploading ? "Uploading..." : "Select file"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            onChange={handleUpload}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>

      {status && (
        <p role="status" className="text-[13px] text-ink-secondary">
          {status}
        </p>
      )}

      {items.length === 0 ? (
        <p className="rounded-[12px] bg-plate p-6 text-[14px] text-ink-muted hairline-border">
          No uploaded media objects yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.path}
              className="rounded-[12px] bg-plate p-3 hairline-border space-y-3"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-raised">
                <Image
                  src={item.url}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-[11px] text-ink-muted">
                  {item.path}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(item.url)}
                    aria-label="Copy image URL"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-secondary hover:bg-raised hover:text-ink"
                  >
                    <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.path)}
                    aria-label={`Delete ${item.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted hover:bg-raised hover:text-negative"
                  >
                    <Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
