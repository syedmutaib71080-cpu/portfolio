export type ContactKind = "whatsapp" | "instagram" | "email" | "project";

export interface ContactDestination {
  id: string;
  label: string;
  kind: ContactKind;
  href: string | null;
  displayValue: string;
  description: string;
  placeholderNote: string;
}

/**
 * Formats a verified E.164 phone number (digits only) into a standard wa.me link.
 */
export function formatWhatsAppUrl(
  phoneDigits: string,
  prefillMessage?: string
): string {
  const clean = phoneDigits.replace(/\D/g, "");
  const base = `https://wa.me/${clean}`;
  if (!prefillMessage) return base;
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

export const CONTACT_CONTENT = {
  folio: "04 — Contact & links",
  headline: "Direct contact",
  intro:
    "Simple, direct ways to reach Syed Mutaib — no contact forms or unnecessary steps.",
  whatsapp: {
    id: "contact-whatsapp",
    label: "WhatsApp",
    kind: "whatsapp" as const,
    href: null as string | null,
    displayValue: "[Placeholder — awaiting verified WhatsApp number]",
    description:
      "Primary direct channel for project inquiries, collaborations, and quick conversations.",
    placeholderNote: "Awaiting verified WhatsApp number or wa.me link",
  } satisfies ContactDestination,
  secondaryChannels: [
    {
      id: "contact-instagram",
      label: "Instagram",
      kind: "instagram",
      href: null,
      displayValue: "[Placeholder — awaiting verified Instagram handle]",
      description: "Updates, visual work, and personal brand presence.",
      placeholderNote: "Awaiting verified Instagram URL",
    },
    {
      id: "contact-email",
      label: "Email",
      kind: "email",
      href: null,
      displayValue: "[Placeholder — awaiting verified email address]",
      description: "Optional direct email once provided.",
      placeholderNote: "Awaiting verified email",
    },
  ] satisfies ContactDestination[],
  projectLinks: [
    {
      id: "link-localfit",
      label: "LocalFit — Featured case study",
      href: "/work/localfit",
    },
    {
      id: "link-work",
      label: "Work archive",
      href: "/work",
    },
    {
      id: "link-websites",
      label: "Websites & experiments",
      href: "/websites",
    },
  ] as const,
} as const;
