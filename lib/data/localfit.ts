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
  subtitle: "Primary featured project in Syed Mutaib's portfolio.",
  status: "Awaiting verified details & product assets",
  overview:
    "[Placeholder — awaiting verified LocalFit overview describing what the product is and who it is built for.]",
  problem:
    "[Placeholder — awaiting verified problem statement explaining the core user need LocalFit addresses.]",
  approach:
    "[Placeholder — awaiting verified product decisions, development journey, and architectural choices.]",
  walkthrough: [
    {
      id: "01",
      title: "Product introduction",
      caption:
        "[Placeholder — awaiting primary desktop screenshot and caption of LocalFit's main experience.]",
      imageUrl: null,
      imageAlt: "LocalFit primary interface placeholder",
      assetNote: "Awaiting desktop screenshot (PNG/WebP)",
    },
    {
      id: "02",
      title: "Core user flow",
      caption:
        "[Placeholder — awaiting walkthrough screenshot showing LocalFit's key user interaction.]",
      imageUrl: null,
      imageAlt: "LocalFit core workflow placeholder",
      assetNote: "Awaiting workflow capture",
    },
    {
      id: "03",
      title: "Mobile & responsive view",
      caption:
        "[Placeholder — awaiting mobile product capture or responsive layout showcase.]",
      imageUrl: null,
      imageAlt: "LocalFit mobile interface placeholder",
      assetNote: "Awaiting mobile screenshot",
    },
  ],
  techStack: ["[Placeholder — awaiting verified stack]"],
  challenges:
    "[Placeholder — awaiting verified engineering or product challenges encountered while building LocalFit.]",
  honestLimitations:
    "Product copy, technical details, screenshots, and external links are intentionally omitted until verified by Syed Mutaib.",
  links: {
    live: {
      label: "Live website",
      url: null,
      placeholderNote: "Awaiting verified live URL",
    },
    github: {
      label: "GitHub repository",
      url: null,
      placeholderNote: "Awaiting repository URL (if public)",
    },
  },
};
