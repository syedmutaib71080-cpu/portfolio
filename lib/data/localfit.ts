export interface CaseStudyStep {
  id: string;
  title: string;
  caption: string;
  imageUrl: string | null;
  imageAlt: string;
  assetNote: string;
}

export interface CaseStudyLink {
  label: string;
  url: string | null;
  placeholderNote: string;
}

export interface ProjectCaseStudy {
  slug: string;
  folio: string;
  title: string;
  subtitle: string;
  status: string;
  overview: string;
  problem: string;
  approach: string;
  walkthrough: CaseStudyStep[];
  techStack: string[];
  challenges: string;
  honestLimitations: string;
  links: {
    live: CaseStudyLink;
    github: CaseStudyLink;
  };
}

export const LOCALFIT_CASE_STUDY: ProjectCaseStudy = {
  slug: "localfit",
  folio: "01 — Featured case study",
  title: "LocalFit",
  subtitle:
    "AI-powered health and fitness platform designed for people in Coastal Uttara Kannada.",
  status: "Publicly deployed for testing",
  overview:
    "LocalFit is an AI-powered health and fitness platform designed for people in Coastal Uttara Kannada. It helps users track their daily nutrition, monitor calories and macros, record workouts, and make healthier lifestyle decisions with AI-powered assistance. Built with regional food awareness in mind, LocalFit aims to make nutrition and fitness tracking more practical for people whose everyday meals are rooted in local coastal cuisine.",
  problem:
    "Existing fitness platforms often lack context for regional Indian cuisines, making it difficult for people in Coastal Uttara Kannada to accurately and conveniently track their everyday meals. Nutrition tracking can also be unnecessarily complicated, while calorie tracking, workouts and health monitoring are frequently fragmented across different tools. LocalFit was conceived to bring these experiences together in a single, AI-assisted platform tailored to regional food habits and everyday fitness.",
  approach:
    "Built through iterative development, AI-assisted workflows, implementation, review and testing. Core capabilities include AI-powered regional food intelligence, nutrition and macro tracking, AI food photo scanning, an AI nutrition assistant, workout and activity tracking, and a unified health dashboard. Next priority: expanding the regional food database to cover more Coastal Karnataka dishes and enabling users to describe meals in their own words for AI nutritional estimation.",
  walkthrough: [
    {
      id: "01",
      title: "Dashboard overview",
      caption:
        "Unified health dashboard bringing daily nutrition, calories, macros, and workout activity together in one place.",
      imageUrl: "/images/localfit/01-dashboard-overview.webp",
      imageAlt: "LocalFit unified health dashboard overview",
      assetNote: "",
    },
    {
      id: "02",
      title: "AI Food Scanner",
      caption:
        "AI food photo scanning designed to make logging everyday regional meals faster and less cumbersome.",
      imageUrl: "/images/localfit/03-ai-food-scan-review.webp",
      imageAlt: "LocalFit AI Food Scanner meal nutritional review",
      assetNote: "",
    },
    {
      id: "03",
      title: "AI Nutrition Assistant",
      caption:
        "AI nutrition assistant helping users make healthier lifestyle decisions with regional food awareness.",
      imageUrl: "/images/localfit/02-ai-nutrition-assistant.webp",
      imageAlt: "LocalFit AI Nutrition Assistant interface",
      assetNote: "",
    },
    {
      id: "04",
      title: "Food Tracker & Regional Foods",
      caption:
        "Supporting nutrition and macro tracking tailored to everyday Coastal Uttara Kannada cuisine.",
      imageUrl: "/images/localfit/04-regional-foods.webp",
      imageAlt: "LocalFit Regional Foods coastal dishes catalog",
      assetNote: "",
    },
  ],
  techStack: ["Verified stack details pending"],
  challenges:
    "Key challenges included regional food awareness limitations, cumbersome nutrition tracking flows, fragmented fitness and health workflows, and building a secure backend architecture with thorough testing.",
  honestLimitations:
    "Outcome: LocalFit is publicly deployed and currently available for testing. No commercial or user-volume metrics are claimed. Verified live/repository URLs and verified technology stack details are not yet added.",
  links: {
    live: {
      label: "Live website",
      url: null,
      placeholderNote: "Publicly deployed for testing (URL pending)",
    },
    github: {
      label: "GitHub repository",
      url: null,
      placeholderNote: "Awaiting repository URL (if public)",
    },
  },
};
