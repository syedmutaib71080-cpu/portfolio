import type { Metadata } from "next";
import {
  getPublicExperiments,
  getPublicWebsites,
} from "@/lib/data/cms-public";
import { WebsitesShowcase } from "@/components/websites/WebsitesShowcase";

export const metadata: Metadata = {
  title: "Websites & experiments",
  description:
    "Websites, prototypes, and technical explorations built by Syed Mutaib.",
};

export default async function WebsitesPage() {
  const [websites, experiments] = await Promise.all([
    getPublicWebsites(),
    getPublicExperiments(),
  ]);

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-8 md:py-16">
      <header className="mb-10 space-y-3 hairline-b pb-8">
        <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
          02 — Websites &amp; experiments
        </p>
        <h1 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink md:text-[52px] md:tracking-[-0.025em]">
          Websites &amp; lab explorations
        </h1>
        <p className="max-w-[42rem] text-[16px] leading-6 text-ink-secondary">
          A curated showcase for client and personal websites alongside smaller
          AI and technical prototypes.
        </p>
      </header>

      <WebsitesShowcase websites={websites} experiments={experiments} />
    </div>
  );
}
