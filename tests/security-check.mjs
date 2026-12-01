import assert from "node:assert/strict";
import {
  isSafeUrl,
  profileSchema,
  projectSchema,
  skillSchema,
  verifyImageMagicBytes,
  websiteSchema,
} from "../lib/validation/cms.ts";

// 1. URL XSS / Scheme Validation
assert.equal(isSafeUrl("https://localfit.app"), true);
assert.equal(isSafeUrl("/work/localfit"), true);
assert.equal(isSafeUrl("javascript:alert(1)"), false);
assert.equal(isSafeUrl("data:text/html,<script>alert(1)</script>"), false);
assert.equal(isSafeUrl("vbscript:msgbox(1)"), false);
assert.equal(isSafeUrl("//evil.example.com"), false);

// 2. Project Schema Validation
assert.equal(
  projectSchema.safeParse({
    title: "Test",
    slug: "../admin",
    short_description: "Summary",
    category: "Products",
  }).success,
  false
);
assert.equal(
  projectSchema.safeParse({
    title: "Test",
    slug: "valid-slug",
    short_description: "Summary",
    category: "Products",
    live_url: "javascript:alert(1)",
  }).success,
  false
);
assert.equal(
  projectSchema.safeParse({
    title: "LocalFit",
    slug: "localfit",
    short_description: "Verified summary",
    category: "Products",
    live_url: "https://example.com",
  }).success,
  true
);

// 3. Website, Skill & Profile Schema Validation
assert.equal(
  websiteSchema.safeParse({
    name: "Site",
    description: "Desc",
    live_url: "javascript:void(0)",
  }).success,
  false
);
assert.equal(
  websiteSchema.safeParse({
    name: "Site",
    description: "Desc",
    live_url: "https://example.com",
  }).success,
  true
);
assert.equal(
  skillSchema.safeParse({ name: "TypeScript", category: "Software" }).success,
  true
);
assert.equal(
  profileSchema.safeParse({
    name: "Syed Mutaib",
    headline: "Headline",
    contact_email: "not-an-email",
  }).success,
  false
);
assert.equal(
  profileSchema.safeParse({
    name: "Syed Mutaib",
    headline: "Headline",
    whatsapp_url: "https://wa.me/1234567890",
  }).success,
  true
);

// 4. Magic-byte Upload Validation (PNG, JPEG, WebP, AVIF, Spoofed)
const spoofedHtml = new TextEncoder().encode("<html><script>alert(1)</script>");
assert.equal(verifyImageMagicBytes(spoofedHtml, "image/png"), false);
assert.equal(verifyImageMagicBytes(spoofedHtml, "image/jpeg"), false);
assert.equal(verifyImageMagicBytes(spoofedHtml, "image/webp"), false);
assert.equal(verifyImageMagicBytes(spoofedHtml, "image/avif"), false);

const validPng = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);
const validJpeg = new Uint8Array([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01,
]);
const validWebp = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);
const validAvif = new Uint8Array([
  0x00, 0x00, 0x00, 0x1c, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66,
]);
assert.equal(verifyImageMagicBytes(validPng, "image/png"), true);
assert.equal(verifyImageMagicBytes(validJpeg, "image/jpeg"), true);
assert.equal(verifyImageMagicBytes(validWebp, "image/webp"), true);
assert.equal(verifyImageMagicBytes(validAvif, "image/avif"), true);

console.log("Unit validation checks: PASS (URL safety, Zod schemas, magic bytes)");

// 5. Live HTTP Security, Route & SEO Checks (when SERVER_URL is provided)
const serverUrl = process.env.SERVER_URL;
if (serverUrl) {
  const protectedRoutes = [
    "/admin",
    "/admin/projects",
    "/admin/websites",
    "/admin/skills",
    "/admin/profile",
    "/admin/media",
  ];

  for (const route of protectedRoutes) {
    const res = await fetch(`${serverUrl}${route}`, { redirect: "manual" });
    assert.equal(res.status, 307, `Expected 307 for ${route}, got ${res.status}`);
    assert.ok((res.headers.get("location") ?? "").includes("/admin/login"));
    assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow");
    assert.equal(res.headers.get("cache-control"), "no-store, max-age=0");
  }

  const uploadRes = await fetch(`${serverUrl}/api/admin/upload`, {
    method: "POST",
    redirect: "manual",
  });
  assert.equal(uploadRes.status, 401);
  assert.equal(uploadRes.headers.get("x-robots-tag"), "noindex, nofollow");

  const loginRes = await fetch(`${serverUrl}/admin/login`, {
    redirect: "manual",
  });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.headers.get("x-robots-tag"), "noindex, nofollow");

  const publicRoutes = [
    "/",
    "/work",
    "/work/localfit",
    "/work/tablevision-ai",
    "/websites",
    "/about",
    "/contact",
    "/design-system",
  ];
  for (const route of publicRoutes) {
    const res = await fetch(`${serverUrl}${route}`);
    assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "SAMEORIGIN");
  }

  const robotsRes = await fetch(`${serverUrl}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsText = await robotsRes.text();
  assert.ok(robotsText.includes("Disallow: /admin"));
  assert.ok(robotsText.includes("Disallow: /api/admin/"));

  const sitemapRes = await fetch(`${serverUrl}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapText = await sitemapRes.text();
  assert.ok(sitemapText.includes("/work/localfit"));
  assert.ok(!sitemapText.includes("/admin"));

  console.log(
    "Live HTTP security, header, route & SEO checks: PASS (all 16 endpoints)"
  );
}
