import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminOrThrow } from "@/lib/supabase/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_MIMES,
  MAX_UPLOAD_BYTES,
  verifyImageMagicBytes,
} from "@/lib/validation/cms";

const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
};

export async function POST(request: Request) {
  try {
    await requireAdminOrThrow();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Storage backend is not configured" },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "File must be between 1 byte and 5 MB" },
      { status: 400 }
    );
  }

  if (
    !ALLOWED_IMAGE_MIMES.includes(
      file.type as (typeof ALLOWED_IMAGE_MIMES)[number]
    )
  ) {
    return NextResponse.json(
      { error: "Unsupported image format. Allowed: PNG, JPEG, WebP, AVIF" },
      { status: 400 }
    );
  }

  const buffer = new Uint8Array(await file.arrayBuffer());
  if (!verifyImageMagicBytes(buffer, file.type)) {
    return NextResponse.json(
      { error: "File signature does not match declared image type" },
      { status: 400 }
    );
  }

  const ext = MIME_TO_EXT[file.type] ?? "bin";
  const safePath = `uploads/${randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("portfolio-media")
    .upload(safePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      { error: "Failed to store uploaded media" },
      { status: 500 }
    );
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("portfolio-media").getPublicUrl(safePath);

  return NextResponse.json(
    { path: safePath, url: publicUrl },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}
