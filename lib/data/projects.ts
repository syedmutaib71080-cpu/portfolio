import {
  LOCALFIT_CASE_STUDY,
  type CaseStudyLink,
  type CaseStudyStep,
} from "./localfit";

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
      "AI-powered health and fitness platform designed for people in Coastal Uttara Kannada to track nutrition, macros, and workouts.",
    detailedDescription: LOCALFIT_CASE_STUDY.overview,
    category: "Products",
    tags: ["Featured", "AI", "Health & Fitness"],
    isFeatured: true,
    displayOrder: 1,
    status: LOCALFIT_CASE_STUDY.status,
    dateLabel: "Active",
    coverImage: {
      url: "/images/localfit/01-dashboard-overview.webp",
      alt: "LocalFit unified health dashboard overview",
      note: "",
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
      "AI-powered restaurant monitoring system for real-time table occupancy detection, table-zone monitoring, and operational visibility.",
    detailedDescription:
      "TableVision AI is an AI-powered restaurant monitoring system designed to help restaurant managers monitor table occupancy and service operations in real time. It identifies which tables are occupied, available or awaiting cleaning, and aims to highlight occupied tables where service may be delayed. By analysing table occupancy patterns and restaurant activity over time, TableVision AI aims to help managers understand peak hours, improve table turnover, reduce operational bottlenecks and make better decisions to increase restaurant efficiency.",
    category: "AI",
    tags: ["AI", "Computer Vision", "Prototype"],
    isFeatured: false,
    displayOrder: 2,
    status: "Working prototype (controlled testing)",
    dateLabel: "Prototype",
    coverImage: {
      url: "/images/tablevision-ai/03-live-cctv.webp",
      alt: "TableVision AI live CCTV monitoring",
      note: "",
    },
    walkthrough: [
      {
        id: "01",
        title: "Live CCTV monitoring",
        caption:
          "Video-based monitoring pipeline running AI table occupancy detection and object tracking across defined table zones.",
        imageUrl: "/images/tablevision-ai/03-live-cctv.webp",
        imageAlt: "TableVision AI live CCTV monitoring",
        assetNote: "",
      },
      {
        id: "02",
        title: "Floor & Tables dashboard",
        caption:
          "Monitoring dashboard surfacing table-state monitoring and occupancy analytics infrastructure.",
        imageUrl: "/images/tablevision-ai/02-table-status-overview.webp",
        imageAlt: "TableVision AI Floor and Tables status overview dashboard",
        assetNote: "",
      },
      {
        id: "03",
        title: "Spatial table-layout",
        caption:
          "Table-zone configuration mapping video detections to defined restaurant table zones.",
        imageUrl: "/images/tablevision-ai/01-floor-tables.webp",
        imageAlt: "TableVision AI spatial table layout grid",
        assetNote: "",
      },
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "Python",
      "YOLO11n",
      "ByteTrack",
      "OpenCV",
      "Supabase",
      "Docker / Docker Compose",
    ],
    caseStudy: {
      problem:
        "Restaurants face unclear table availability, cleaning delays, service delays, lack of peak-hour visibility, and operational inefficiencies with potential lost revenue opportunities.",
      approach:
        "Developed through an iterative, staged engineering process combining object detection with defined table zones, object tracking, and table-state logic. Built incrementally on limited hardware with focus on queue management, resource usage, throughput, recovery behaviour, synthetic dataset engineering, controlled video testing, and stress testing. Core verified modules: AI table occupancy detection, table-zone monitoring, video-based monitoring pipeline, object tracking, table-state monitoring, monitoring dashboard, and occupancy analytics infrastructure. Future focus: improving detection reliability across varied layouts, lighting, and camera angles, and progressing toward real-world CCTV pilot validation.",
      challenges:
        "Translating raw video detections into reliable table-level states required reasoning about defined table zones rather than merely detecting people. Building a stable video-processing pipeline on limited hardware (managing queues, state transitions, and recovery) and validating the system through synthetic dataset engineering and controlled video stress tests were major hurdles; broader real-world restaurant validation remains a work in progress.",
      honestLimitations:
        "Outcome: Working prototype tested with controlled video inputs, table-zone configurations, object detection and tracking, and stability/recovery testing. Broader real-world CCTV validation remains a next step, and unvalidated cleaning or waiter-delay detection is not portrayed as fully automated and proven.",
    },
    links: {
      live: {
        label: "Live demo",
        url: "https://tablevision-ai-staging.netlify.app/",
        placeholderNote: "Staging prototype",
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
