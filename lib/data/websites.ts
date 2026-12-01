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
 * Verified website entries.
 * Intentionally empty until Syed Mutaib supplies real websites or adds them via the Phase 10 CMS.
 */
export const WEBSITES_DATA: readonly WebsiteEntry[] = [];

/**
 * Verified experiment entries.
 * Intentionally empty until Syed Mutaib supplies real experiments or adds them via the Phase 10 CMS.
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
