import type { Metadata } from "next";
import { getPublicProjects } from "@/lib/data/cms-public";
import { ProjectLedger } from "@/components/work/ProjectLedger";

export const metadata: Metadata = {
  title: "Work — Project archive",
  description:
    "Projects, AI explorations, and digital products by Syed Mutaib, featuring LocalFit and TableVision AI.",
};

export default async function WorkArchivePage() {
  const projects = await getPublicProjects();

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-8 md:py-16">
      <header className="mb-10 space-y-3 hairline-b pb-8">
        <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
          01 — Project archive
        </p>
        <h1 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink md:text-[52px] md:tracking-[-0.025em]">
          Selected work &amp; explorations
        </h1>
        <p className="max-w-[42rem] text-[16px] leading-6 text-ink-secondary">
          A structured index of software products, AI projects, and experiments.
          Select any entry to inspect its context, decisions, and current
          status.
        </p>
      </header>

      <ProjectLedger projects={projects} />
    </div>
  );
}
