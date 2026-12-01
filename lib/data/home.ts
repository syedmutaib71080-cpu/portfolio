export interface HomeLayerItem {
  id: string;
  label: string;
  summary: string;
  assetStatus: string;
}

export interface SelectedWorkItem {
  index: string;
  title: string;
  category: string;
  status: string;
  href: string;
}

export const HOME_CONTENT = {
  folio: "00 — Syed Mutaib",
  headline: "Building software, AI tools & digital products",
  intro:
    "I am Syed Mutaib — a learner and builder exploring artificial intelligence, web software, and practical product creation.",
  primaryAction: {
    label: "Explore LocalFit",
    href: "/work/localfit",
  },
  secondaryAction: {
    label: "View all work",
    href: "/work",
  },
  localFitStage: {
    title: "LocalFit",
    subtitle: "Primary featured project",
    layers: [
      {
        id: "01",
        label: "Product overview",
        summary:
          "[Placeholder — awaiting verified LocalFit overview and primary desktop product screenshot.]",
        assetStatus: "Awaiting screenshot",
      },
      {
        id: "02",
        label: "Core workflow",
        summary:
          "[Placeholder — awaiting verified LocalFit user flow and mobile interface capture.]",
        assetStatus: "Awaiting flow asset",
      },
      {
        id: "03",
        label: "Technical notes",
        summary:
          "[Placeholder — awaiting verified LocalFit architecture, stack, and engineering decisions.]",
        assetStatus: "Awaiting details",
      },
    ] satisfies HomeLayerItem[],
  },
  selectedIndex: [
    {
      index: "01",
      title: "LocalFit",
      category: "Featured product",
      status: "Awaiting verified assets",
      href: "/work/localfit",
    },
    {
      index: "02",
      title: "TableVision AI",
      category: "AI project",
      status: "In archive",
      href: "/work/tablevision-ai",
    },
    {
      index: "03",
      title: "Websites & experiments",
      category: "Web development",
      status: "Showcase",
      href: "/websites",
    },
  ] satisfies SelectedWorkItem[],
  aboutTeaser: {
    folio: "02 — Journey",
    heading: "Learning by building real software",
    body: "[Placeholder — final About narrative will be written after our discovery interview, covering your journey into AI, software development, and product creation.]",
    ctaLabel: "About Syed Mutaib",
    href: "/about",
  },
  contactTeaser: {
    folio: "03 — Direct contact",
    heading: "Start a conversation",
    body: "Reach out directly via WhatsApp or Instagram once verified contact links are added.",
    whatsappLabel: "WhatsApp [Placeholder]",
    instagramLabel: "Instagram [Placeholder]",
    href: "/contact",
  },
} as const;
