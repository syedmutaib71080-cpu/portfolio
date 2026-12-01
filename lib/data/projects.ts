import { LOCALFIT_CASE_STUDY, type CaseStudyLink, type CaseStudyStep } from "./localfit";

export type ProjectCategory =
  | "Products"
  | "AI"
  | "Software"
  | "Web development"
  | "Experiments";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "Products",
  "AI",
  "Software",
  "Web development",
  "Experiments",
] as const;

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: ProjectCategory;
  tags: string[];
  isFeatured: boolean;
  displayOrder: number;
  status: string;
  dateLabel: string;
  coverImage: {
    url: string | null;
    alt: string;
    note: string;
  };
  walkthrough?: CaseStudyStep[];
  techStack: string[];
  caseStudy?: {
    problem: string;
    approach: string;
    challenges: string;
    honestLimitations: string;
  };
  links: {
    live: CaseStudyLink;
    github: CaseStudyLink;
  };
  isPublished: boolean;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "proj-localfit",
    slug: LOCALFIT_CASE_STUDY.slug,
    title: LOCALFIT_CASE_STUDY.title,
    shortDescription:
      "[Placeholder — awaiting verified LocalFit summary and product overview.]",
    detailedDescription: LOCALFIT_CASE_STUDY.overview,
    category: "Products",
    tags: ["Featured", "Product"],
    isFeatured: true,
    displayOrder: 1,
    status: LOCALFIT_CASE_STUDY.status,
    dateLabel: "Date pending",
    coverImage: {
      url: null,
      alt: "LocalFit cover preview placeholder",
      note: "Awaiting LocalFit cover screenshot",
    },
    walkthrough: LOCALFIT_CASE_STUDY.walkthrough,
    techStack: LOCALFIT_CASE_STUDY.techStack,
    caseStudy: {
      problem: LOCALFIT_CASE_STUDY.problem,
      approach: LOCALFIT_CASE_STUDY.approach,
      challenges: LOCALFIT_CASE_STUDY.challenges,
      honestLimitations: LOCALFIT_CASE_STUDY.honestLimitations,
    },
    links: LOCALFIT_CASE_STUDY.links,
    isPublished: true,
  },
  {
    id: "proj-tablevision-ai",
    slug: "tablevision-ai",
    title: "TableVision AI",
    shortDescription:
      "[Placeholder — awaiting verified TableVision AI description, capabilities, and screenshots.]",
    detailedDescription:
      "[Placeholder — awaiting verified TableVision AI overview describing what it does, how it works, and the problem it addresses.]",
    category: "AI",
    tags: ["AI", "Project"],
    isFeatured: false,
    displayOrder: 2,
    status: "Awaiting verified details & assets",
    dateLabel: "Date pending",
    coverImage: {
      url: null,
      alt: "TableVision AI cover preview placeholder",
      note: "Awaiting TableVision AI screenshot",
    },
    techStack: ["[Placeholder — awaiting verified stack]"],
    caseStudy: {
      problem:
        "[Placeholder — awaiting verified problem statement for TableVision AI.]",
      approach:
        "[Placeholder — awaiting verified technical approach and implementation details.]",
      challenges:
        "[Placeholder — awaiting verified challenges encountered during development.]",
      honestLimitations:
        "Project description, technical stack, media, and external links are intentionally omitted until verified by Syed Mutaib.",
    },
    links: {
      live: {
        label: "Live website",
        url: null,
        placeholderNote: "Awaiting verified URL",
      },
      github: {
        label: "GitHub repository",
        url: null,
        placeholderNote: "Awaiting repository URL (if public)",
      },
    },
    isPublished: true,
  },
];

export function getPublishedProjects(): PortfolioProject[] {
  return [...PORTFOLIO_PROJECTS]
    .filter((p) => p.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.isPublished && p.slug === slug);
}

export function getRelatedProjects(
  currentSlug: string,
  limit = 2
): PortfolioProject[] {
  return getPublishedProjects()
    .filter((p) => p.slug !== currentSlug)
    .slice(0, limit);
}
