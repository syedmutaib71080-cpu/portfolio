import { z } from "zod";

/**
 * Allows only safe http/https URLs or relative paths starting with '/'.
 * Rejects javascript:, data:, vbscript:, and malformed schemes.
 */
export function isSafeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const optionalSafeUrl = z
  .string()
  .trim()
  .max(500, "URL too long")
  .refine(isSafeUrl, "Only http://, https://, or relative / paths are allowed")
  .optional()
  .transform((v) => (v && v.length > 0 ? v : null));

export const PROJECT_CATEGORY_VALUES = [
  "Products",
  "AI",
  "Software",
  "Web development",
  "Experiments",
] as const;

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(80)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers, and hyphens only"
    ),
  short_description: z.string().trim().min(1, "Summary is required").max(400),
  detailed_description: z.string().trim().max(4000).default(""),
  category: z.enum(PROJECT_CATEGORY_VALUES),
  tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  status: z.string().trim().min(1).max(80).default("In progress"),
  date_label: z.string().trim().min(1).max(40).default("Date pending"),
  cover_image_url: optionalSafeUrl,
  tech_stack: z.array(z.string().trim().min(1).max(50)).max(20).default([]),
  live_url: optionalSafeUrl,
  github_url: optionalSafeUrl,
  problem_text: z.string().trim().max(4000).default(""),
  approach_text: z.string().trim().max(4000).default(""),
  challenges_text: z.string().trim().max(4000).default(""),
  limitations_text: z.string().trim().max(2000).default(""),
  is_featured: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_published: z.boolean().default(false),
});

export const websiteSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Name is required").max(120),
  description: z.string().trim().min(1, "Description is required").max(500),
  context: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  preview_image_url: optionalSafeUrl,
  live_url: optionalSafeUrl,
  tech_stack: z.array(z.string().trim().min(1).max(50)).max(20).default([]),
  is_featured: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_visible: z.boolean().default(false),
});

export const skillSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Skill name is required").max(80),
  category: z.string().trim().min(1, "Category is required").max(60),
  description: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  proficiency_label: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
  is_visible: z.boolean().default(true),
});

export const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  headline: z.string().trim().min(1, "Headline is required").max(160),
  intro: z.string().trim().max(500).default(""),
  about_heading: z.string().trim().max(120).default("The journey so far"),
  about_body: z.string().trim().max(6000).default(""),
  featured_project_slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  whatsapp_url: optionalSafeUrl,
  whatsapp_display: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  instagram_url: optionalSafeUrl,
  instagram_display: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  contact_email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(120)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v && v.length > 0 ? v : null)),
});

export const ALLOWED_IMAGE_MIMES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
] as const;

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Verifies actual file magic bytes so spoofed MIME types (e.g. HTML disguised as PNG) are rejected.
 */
export function verifyImageMagicBytes(
  bytes: Uint8Array,
  declaredMime: string
): boolean {
  if (bytes.length < 12) return false;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (declaredMime === "image/png") {
    return (
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }

  // JPEG: FF D8 FF
  if (declaredMime === "image/jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  // WebP: RIFF....WEBP
  if (declaredMime === "image/webp") {
    const riff =
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46;
    const webp =
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50;
    return riff && webp;
  }

  // AVIF: ....ftypavif or ....ftypavis
  if (declaredMime === "image/avif") {
    const ftyp =
      bytes[4] === 0x66 &&
      bytes[5] === 0x74 &&
      bytes[6] === 0x79 &&
      bytes[7] === 0x70;
    const avif =
      bytes[8] === 0x61 &&
      bytes[9] === 0x76 &&
      bytes[10] === 0x69 &&
      (bytes[11] === 0x66 || bytes[11] === 0x73);
    return ftyp && avif;
  }

  return false;
}
