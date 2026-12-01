export interface AboutProfile {
  name: string;
  folio: string;
  headline: string;
  intro: string;
  journeyHeading: string;
  journeyBody: string[];
  focusAreas: readonly {
    index: string;
    title: string;
    note: string;
  }[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  iconName?: string;
  description?: string;
  proficiencyLabel?: string;
  displayOrder: number;
  isVisible: boolean;
}

export const ABOUT_PROFILE: AboutProfile = {
  name: "Syed Mutaib",
  folio: "03 — About & skills",
  headline: "Learning, building & exploring software",
  intro:
    "I'm a developer interested in artificial intelligence, software engineering and building practical digital products.",
  journeyHeading: "The journey so far",
  journeyBody: [
    "I'm a developer interested in artificial intelligence, software engineering and building practical digital products. I enjoy turning ideas into working projects, experimenting with new technologies and using AI-assisted development tools to accelerate my learning and development process.",
    "My experience includes developing web applications, experimenting with computer vision, integrating AI capabilities and working through the challenges of building and testing real software systems.",
    "I'm continuously learning, exploring new technologies and working toward building more advanced AI-driven products.",
  ],
  focusAreas: [
    {
      index: "01",
      title: "Artificial intelligence",
      note: "Exploring practical AI workflows and software applications.",
    },
    {
      index: "02",
      title: "Software development",
      note: "Building functional, maintainable web and software tools.",
    },
    {
      index: "03",
      title: "Product creation",
      note: "Turning ideas into usable digital products like LocalFit.",
    },
    {
      index: "04",
      title: "Experimentation",
      note: "Testing new ideas, prototypes, and technical concepts.",
    },
  ],
};

/**
 * Dynamic skills list.
 * Intentionally empty (per content integration scope: Skills section not populated in this task).
 */
export const SKILLS_DATA: readonly SkillItem[] = [];

export function getVisibleSkills(): SkillItem[] {
  return [...SKILLS_DATA]
    .filter((s) => s.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function groupSkillsByCategory(
  skills: readonly SkillItem[]
): { category: string; items: SkillItem[] }[] {
  const groups = new Map<string, SkillItem[]>();
  for (const skill of skills) {
    const list = groups.get(skill.category) ?? [];
    list.push(skill);
    groups.set(skill.category, list);
  }
  return Array.from(groups.entries()).map(([category, items]) => ({
    category,
    items,
  }));
}
