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
    "I am Syed Mutaib — focused on artificial intelligence, software development, and building practical digital products.",
  journeyHeading: "The journey so far",
  journeyBody: [
    "[Placeholder — final personal biography will be written after our discovery interview, covering how you started learning, what motivates you to build, and where you are headed.]",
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
 * Intentionally empty until Syed Mutaib provides verified skills or adds them in the Phase 10 CMS.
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
