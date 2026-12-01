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
    "I'm a developer interested in artificial intelligence, software engineering and building practical digital products.",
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
        label: "Dashboard overview",
        summary:
          "Unified health dashboard bringing daily nutrition, calories, macros, and workout activity together with Coastal Uttara Kannada food awareness.",
        assetStatus: "Screenshot ready",
      },
      {
        id: "02",
        label: "AI Food Scanner",
        summary:
          "AI food photo scanning designed to make logging everyday regional meals faster and less cumbersome.",
        assetStatus: "Screenshot ready",
      },
      {
        id: "03",
        label: "AI Nutrition Assistant",
        summary:
          "AI nutrition assistant supporting healthier lifestyle decisions tailored to local coastal cuisine.",
        assetStatus: "Screenshot ready",
      },
    ] satisfies HomeLayerItem[],
  },
  selectedIndex: [
    {
      index: "01",
      title: "LocalFit",
      category: "Featured product",
      status: "Publicly deployed for testing",
      href: "/work/localfit",
    },
    {
      index: "02",
      title: "TableVision AI",
      category: "AI",
      status: "Working prototype",
      href: "/work/tablevision-ai",
    },
    {
      index: "03",
      title: "Websites & experiments",
      category: "Web development",
      status: "3 demo links",
      href: "/websites",
    },
  ] satisfies SelectedWorkItem[],
  aboutTeaser: {
    folio: "02 — Journey",
    heading: "Learning, experimenting & building real software",
    body: "My experience includes developing web applications, experimenting with computer vision, integrating AI capabilities and working through the challenges of building and testing real software systems.",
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
