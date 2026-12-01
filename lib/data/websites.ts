export interface WebsiteEntry {
  id: string;
  name: string;
  description: string;
  context?: string;
  previewImage: {
    url: string | null;
    alt: string;
    note: string;
  };
  linkOnly?: boolean;
  liveUrl: string | null;
  techStack: string[];
  isFeatured: boolean;
  displayOrder: number;
  isVisible: boolean;
}

export type ExperimentKind =
  | "AI experiment"
  | "Technical exploration"
  | "Prototype"
  | "Small application";

export interface ExperimentEntry {
  id: string;
  title: string;
  kind: ExperimentKind;
  description: string;
  status: string;
  liveUrl: string | null;
  repoUrl: string | null;
  techStack: string[];
  displayOrder: number;
  isVisible: boolean;
}

/**
 * Three separate link-only demo website projects (without screenshots).
 */
export const WEBSITES_DATA: readonly WebsiteEntry[] = [
  {
    id: "site-murdeshwar-taxis",
    name: "Murdeshwar Taxis",
    description:
      "A website concept designed to attract potential customers for a local taxi and travel service.",
    context: "Demo project · Built with Google Antigravity",
    previewImage: {
      url: null,
      alt: "",
      note: "",
    },
    linkOnly: true,
    liveUrl: "https://murdeshwaretaxis.netlify.app/",
    techStack: [],
    isFeatured: false,
    displayOrder: 1,
    isVisible: true,
  },
  {
    id: "site-demo-2",
    name: "Demo website 02",
    description: "Link-only demo website.",
    context: "Demo project",
    previewImage: {
      url: null,
      alt: "",
      note: "",
    },
    linkOnly: true,
    liveUrl: "https://profound-sprite-e0590d.netlify.app/",
    techStack: [],
    isFeatured: false,
    displayOrder: 2,
    isVisible: true,
  },
  {
    id: "site-demo-3",
    name: "Demo website 03",
    description: "Link-only demo website.",
    context: "Demo project",
    previewImage: {
      url: null,
      alt: "",
      note: "",
    },
    linkOnly: true,
    liveUrl: "https://unrivaled-malasada-4e7190.netlify.app/",
    techStack: [],
    isFeatured: false,
    displayOrder: 3,
    isVisible: true,
  },
];

/**
 * Verified experiment entries.
 */
export const EXPERIMENTS_DATA: readonly ExperimentEntry[] = [];

export function getVisibleWebsites(): WebsiteEntry[] {
  return [...WEBSITES_DATA]
    .filter((w) => w.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getVisibleExperiments(): ExperimentEntry[] {
  return [...EXPERIMENTS_DATA]
    .filter((e) => e.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
