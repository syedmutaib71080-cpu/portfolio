import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { HOME_CONTENT } from "@/lib/data/home";
import {
  getProjectBySlug as getStaticProjectBySlug,
  getPublishedProjects as getStaticProjects,
  type PortfolioProject,
  type ProjectCategory,
} from "@/lib/data/projects";
import {
  getVisibleExperiments as getStaticExperiments,
  getVisibleWebsites as getStaticWebsites,
  type ExperimentEntry,
  type WebsiteEntry,
} from "@/lib/data/websites";
import {
  ABOUT_PROFILE,
  getVisibleSkills as getStaticSkills,
  type AboutProfile,
  type SkillItem,
} from "@/lib/data/about";
import { CONTACT_CONTENT } from "@/lib/data/contact";

/**
 * Cookie-less public Supabase client for published/visible reads via RLS.
 * Keeps public routes statically/ISR cacheable without forcing dynamic cookies().
 */
function createPublicSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}

interface DbProjectRow {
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
  gallery_urls: string[];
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

function mapDbProject(row: DbProjectRow): PortfolioProject {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortDescription: row.short_description,
    detailedDescription: row.detailed_description || row.short_description,
    category: (row.category as ProjectCategory) || "Software",
    tags: row.tags ?? [],
    isFeatured: row.is_featured,
    displayOrder: row.display_order,
    status: row.status,
    dateLabel: row.date_label,
    coverImage: {
      url: row.cover_image_url,
      alt: `${row.title} preview`,
      note: row.cover_image_url ? "" : `Awaiting ${row.title} screenshot`,
    },
    walkthrough:
      row.gallery_urls && row.gallery_urls.length > 0
        ? row.gallery_urls.map((url, idx) => ({
            id: `0${idx + 1}`,
            title: `${row.title} — Screen 0${idx + 1}`,
            caption: row.short_description,
            imageUrl: url,
            imageAlt: `${row.title} screenshot ${idx + 1}`,
            assetNote: "",
          }))
        : undefined,
    techStack: row.tech_stack ?? [],
    caseStudy:
      row.problem_text || row.approach_text || row.challenges_text
        ? {
            problem: row.problem_text,
            approach: row.approach_text,
            challenges: row.challenges_text,
            honestLimitations: row.limitations_text,
          }
        : undefined,
    links: {
      live: {
        label: "Live website",
        url: row.live_url,
        placeholderNote: "Awaiting verified URL",
      },
      github: {
        label: "GitHub repository",
        url: row.github_url,
        placeholderNote: "Awaiting repository URL (if public)",
      },
    },
    isPublished: row.is_published,
  };
}

export async function getPublicProjects(): Promise<PortfolioProject[]> {
  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return getStaticProjects();

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return getStaticProjects();
    }
    return (data as DbProjectRow[]).map(mapDbProject);
  } catch {
    return getStaticProjects();
  }
}

export async function getPublicProjectBySlug(
  slug: string
): Promise<PortfolioProject | undefined> {
  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return getStaticProjectBySlug(slug);

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (error || !data) {
      return getStaticProjectBySlug(slug);
    }
    return mapDbProject(data as DbProjectRow);
  } catch {
    return getStaticProjectBySlug(slug);
  }
}

export async function getPublicWebsites(): Promise<WebsiteEntry[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return getStaticWebsites();

  const { data, error } = await supabase
    .from("websites")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return getStaticWebsites();
  }

  return (
    data as {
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
    }[]
  ).map((w) => ({
    id: w.id,
    name: w.name,
    description: w.description,
    context: w.context ?? undefined,
    previewImage: {
      url: w.preview_image_url,
      alt: `${w.name} preview`,
      note: w.preview_image_url ? "" : `Awaiting ${w.name} screenshot`,
    },
    liveUrl: w.live_url,
    techStack: w.tech_stack ?? [],
    isFeatured: w.is_featured,
    displayOrder: w.display_order,
    isVisible: w.is_visible,
  }));
}

export async function getPublicExperiments(): Promise<ExperimentEntry[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return getStaticExperiments();

  const { data, error } = await supabase
    .from("experiments")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return getStaticExperiments();
  }

  return (
    data as {
      id: string;
      title: string;
      kind: ExperimentEntry["kind"];
      description: string;
      status: string;
      live_url: string | null;
      repo_url: string | null;
      tech_stack: string[];
      display_order: number;
      is_visible: boolean;
    }[]
  ).map((e) => ({
    id: e.id,
    title: e.title,
    kind: e.kind,
    description: e.description,
    status: e.status,
    liveUrl: e.live_url,
    repoUrl: e.repo_url,
    techStack: e.tech_stack ?? [],
    displayOrder: e.display_order,
    isVisible: e.is_visible,
  }));
}

export async function getPublicSkills(): Promise<SkillItem[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return getStaticSkills();

  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return getStaticSkills();
  }

  return (
    data as {
      id: string;
      name: string;
      category: string;
      icon_name: string | null;
      description: string | null;
      proficiency_label: string | null;
      display_order: number;
      is_visible: boolean;
    }[]
  ).map((s) => ({
    id: s.id,
    name: s.name,
    category: s.category,
    iconName: s.icon_name ?? undefined,
    description: s.description ?? undefined,
    proficiencyLabel: s.proficiency_label ?? undefined,
    displayOrder: s.display_order,
    isVisible: s.is_visible,
  }));
}

interface DbProfileRow {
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

async function getProfileRow(): Promise<DbProfileRow | null> {
  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("site_profile")
      .select("*")
      .eq("id", "singleton")
      .maybeSingle();

    if (error || !data) return null;
    return data as DbProfileRow;
  } catch {
    return null;
  }
}

export async function getPublicHomeData() {
  const profile = await getProfileRow();
  if (!profile) return HOME_CONTENT;

  return {
    ...HOME_CONTENT,
    folio: `00 — ${profile.name}`,
    headline: profile.headline || HOME_CONTENT.headline,
    intro: profile.intro || HOME_CONTENT.intro,
    primaryAction: {
      label: HOME_CONTENT.primaryAction.label,
      href: profile.featured_project_slug
        ? `/work/${profile.featured_project_slug}`
        : HOME_CONTENT.primaryAction.href,
    },
  };
}

export async function getPublicAboutProfile(): Promise<AboutProfile> {
  const profile = await getProfileRow();
  if (!profile) return ABOUT_PROFILE;

  const paragraphs = profile.about_body
    ? profile.about_body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : ABOUT_PROFILE.journeyBody;

  return {
    ...ABOUT_PROFILE,
    name: profile.name || ABOUT_PROFILE.name,
    intro: profile.intro || ABOUT_PROFILE.intro,
    journeyHeading: profile.about_heading || ABOUT_PROFILE.journeyHeading,
    journeyBody: paragraphs.length > 0 ? paragraphs : ABOUT_PROFILE.journeyBody,
  };
}

export async function getPublicContactData() {
  const profile = await getProfileRow();
  if (!profile) return CONTACT_CONTENT;

  return {
    ...CONTACT_CONTENT,
    whatsapp: {
      ...CONTACT_CONTENT.whatsapp,
      href: profile.whatsapp_url ?? CONTACT_CONTENT.whatsapp.href,
      displayValue:
        profile.whatsapp_display ?? CONTACT_CONTENT.whatsapp.displayValue,
    },
    secondaryChannels: [
      {
        ...CONTACT_CONTENT.secondaryChannels[0],
        href: profile.instagram_url ?? CONTACT_CONTENT.secondaryChannels[0].href,
        displayValue:
          profile.instagram_display ??
          CONTACT_CONTENT.secondaryChannels[0].displayValue,
      },
      {
        ...CONTACT_CONTENT.secondaryChannels[1],
        href: profile.contact_email
          ? `mailto:${profile.contact_email}`
          : CONTACT_CONTENT.secondaryChannels[1].href,
        displayValue:
          profile.contact_email ??
          CONTACT_CONTENT.secondaryChannels[1].displayValue,
      },
    ],
  };
}
