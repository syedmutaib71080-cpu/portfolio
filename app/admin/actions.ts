"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdminOrThrow } from "@/lib/supabase/admin-auth";
import { getConfiguredAdminEmail, isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  profileSchema,
  projectSchema,
  skillSchema,
  websiteSchema,
} from "@/lib/validation/cms";

export interface ActionState {
  ok: boolean;
  message: string;
}

function parseCommaList(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function revalidatePublicPortfolio() {
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/websites");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin");
}

export async function loginAdminAction(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  if (!isSupabaseConfigured() || !getConfiguredAdminEmail()) {
    return {
      ok: false,
      message: "CMS backend is not configured in environment variables.",
    };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  // Reject non-admin emails without revealing allowlist details
  const adminEmail = getConfiguredAdminEmail()!;
  if (email !== adminEmail) {
    return { ok: false, message: "Invalid credentials or unauthorized account." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, message: "Authentication service unavailable." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, message: "Invalid credentials or unauthorized account." };
  }

  redirect("/admin");
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function upsertProjectAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const parsed = projectSchema.safeParse({
    id: formData.get("id") ? String(formData.get("id")) : undefined,
    title: formData.get("title"),
    slug: formData.get("slug"),
    short_description: formData.get("short_description"),
    detailed_description: formData.get("detailed_description") ?? "",
    category: formData.get("category"),
    tags: parseCommaList(formData.get("tags")),
    status: formData.get("status") ?? "In progress",
    date_label: formData.get("date_label") ?? "Date pending",
    cover_image_url: formData.get("cover_image_url")
      ? String(formData.get("cover_image_url"))
      : undefined,
    tech_stack: parseCommaList(formData.get("tech_stack")),
    live_url: formData.get("live_url")
      ? String(formData.get("live_url"))
      : undefined,
    github_url: formData.get("github_url")
      ? String(formData.get("github_url"))
      : undefined,
    problem_text: formData.get("problem_text") ?? "",
    approach_text: formData.get("approach_text") ?? "",
    challenges_text: formData.get("challenges_text") ?? "",
    limitations_text: formData.get("limitations_text") ?? "",
    is_featured: formData.get("is_featured") === "on",
    display_order: formData.get("display_order") ?? 0,
    is_published: formData.get("is_published") === "on",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid project input.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, message: "Database is not configured." };
  }

  const payload = { ...parsed.data, updated_at: new Date().toISOString() };
  const { error } = parsed.data.id
    ? await supabase.from("projects").update(payload).eq("id", parsed.data.id)
    : await supabase.from("projects").insert(payload);

  if (error) {
    return { ok: false, message: "Could not save project. Check slug uniqueness." };
  }

  revalidatePublicPortfolio();
  revalidatePath(`/work/${parsed.data.slug}`);
  revalidatePath("/admin/projects");
  return { ok: true, message: "Project saved." };
}

export async function deleteProjectAction(id: string): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  if (!z.string().uuid().safeParse(id).success) {
    return { ok: false, message: "Invalid project ID." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false, message: "Could not delete project." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/projects");
  return { ok: true, message: "Project deleted." };
}

export async function upsertWebsiteAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const parsed = websiteSchema.safeParse({
    id: formData.get("id") ? String(formData.get("id")) : undefined,
    name: formData.get("name"),
    description: formData.get("description"),
    context: formData.get("context") ? String(formData.get("context")) : undefined,
    preview_image_url: formData.get("preview_image_url")
      ? String(formData.get("preview_image_url"))
      : undefined,
    live_url: formData.get("live_url")
      ? String(formData.get("live_url"))
      : undefined,
    tech_stack: parseCommaList(formData.get("tech_stack")),
    is_featured: formData.get("is_featured") === "on",
    display_order: formData.get("display_order") ?? 0,
    is_visible: formData.get("is_visible") === "on",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid website input.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const payload = { ...parsed.data, updated_at: new Date().toISOString() };
  const { error } = parsed.data.id
    ? await supabase.from("websites").update(payload).eq("id", parsed.data.id)
    : await supabase.from("websites").insert(payload);

  if (error) return { ok: false, message: "Could not save website." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/websites");
  return { ok: true, message: "Website saved." };
}

export async function deleteWebsiteAction(id: string): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  if (!z.string().uuid().safeParse(id).success) {
    return { ok: false, message: "Invalid website ID." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const { error } = await supabase.from("websites").delete().eq("id", id);
  if (error) return { ok: false, message: "Could not delete website." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/websites");
  return { ok: true, message: "Website deleted." };
}

export async function upsertSkillAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const parsed = skillSchema.safeParse({
    id: formData.get("id") ? String(formData.get("id")) : undefined,
    name: formData.get("name"),
    category: formData.get("category"),
    description: formData.get("description")
      ? String(formData.get("description"))
      : undefined,
    proficiency_label: formData.get("proficiency_label")
      ? String(formData.get("proficiency_label"))
      : undefined,
    display_order: formData.get("display_order") ?? 0,
    is_visible: formData.get("is_visible") === "on",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid skill input.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const payload = { ...parsed.data, updated_at: new Date().toISOString() };
  const { error } = parsed.data.id
    ? await supabase.from("skills").update(payload).eq("id", parsed.data.id)
    : await supabase.from("skills").insert(payload);

  if (error) return { ok: false, message: "Could not save skill." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/skills");
  return { ok: true, message: "Skill saved." };
}

export async function deleteSkillAction(id: string): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  if (!z.string().uuid().safeParse(id).success) {
    return { ok: false, message: "Invalid skill ID." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) return { ok: false, message: "Could not delete skill." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/skills");
  return { ok: true, message: "Skill deleted." };
}

export async function updateProfileAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    headline: formData.get("headline"),
    intro: formData.get("intro") ?? "",
    about_heading: formData.get("about_heading") ?? "The journey so far",
    about_body: formData.get("about_body") ?? "",
    featured_project_slug: formData.get("featured_project_slug")
      ? String(formData.get("featured_project_slug"))
      : undefined,
    whatsapp_url: formData.get("whatsapp_url")
      ? String(formData.get("whatsapp_url"))
      : undefined,
    whatsapp_display: formData.get("whatsapp_display")
      ? String(formData.get("whatsapp_display"))
      : undefined,
    instagram_url: formData.get("instagram_url")
      ? String(formData.get("instagram_url"))
      : undefined,
    instagram_display: formData.get("instagram_display")
      ? String(formData.get("instagram_display"))
      : undefined,
    contact_email: formData.get("contact_email")
      ? String(formData.get("contact_email"))
      : "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid profile input.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Database is not configured." };

  const { error } = await supabase.from("site_profile").upsert({
    id: "singleton",
    ...parsed.data,
    updated_at: new Date().toISOString(),
  });

  if (error) return { ok: false, message: "Could not update profile." };

  revalidatePublicPortfolio();
  revalidatePath("/admin/profile");
  return { ok: true, message: "Profile & homepage updated." };
}

export async function deleteMediaAction(path: string): Promise<ActionState> {
  try {
    await requireAdminOrThrow();
  } catch {
    return { ok: false, message: "Unauthorized" };
  }

  if (!/^uploads\/[a-f0-9-]+\.(png|jpg|webp|avif)$/.test(path)) {
    return { ok: false, message: "Invalid media path." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Storage is not configured." };

  const { error } = await supabase.storage
    .from("portfolio-media")
    .remove([path]);

  if (error) return { ok: false, message: "Could not delete media object." };

  revalidatePath("/admin/media");
  return { ok: true, message: "Media deleted." };
}
