import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getPublicAboutProfile,
  getPublicSkills,
} from "@/lib/data/cms-public";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";
import { SkillsLedger } from "@/components/about/SkillsLedger";

export const metadata: Metadata = {
  title: "About & skills",
  description:
    "Syed Mutaib's journey of learning, building software, exploring AI, and creating digital products.",
};

export default async function AboutPage() {
  const [profile, skills] = await Promise.all([
    getPublicAboutProfile(),
    getPublicSkills(),
  ]);

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-8 md:py-16">
      {/* Editorial Header */}
      <header className="mb-12 space-y-4 hairline-b pb-8">
        <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
          {profile.folio}
        </p>
        <h1 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink md:text-[56px] md:tracking-[-0.025em]">
          {profile.headline}
        </h1>
        <p className="max-w-[42rem] text-[18px] leading-7 text-ink-secondary">
          {profile.intro}
        </p>
      </header>

      {/* Journey & Focus Areas */}
      <section
        aria-label="Personal journey and focus areas"
        className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12"
      >
        <SpatialPlate
          folio="01"
          label="Personal journey"
          className="lg:col-span-7"
          plateClassName="space-y-4"
        >
          <h2 className="text-[20px] font-medium text-ink">
            {profile.journeyHeading}
          </h2>
          <div className="space-y-4">
            {profile.journeyBody.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-[56ch] text-[15px] leading-7 text-ink-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </SpatialPlate>

        <div className="space-y-4 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border lg:col-span-5">
          <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
            02 — Focus areas
          </p>
          <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
            {profile.focusAreas.map((area) => (
              <div key={area.index} className="py-4 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[12px] text-ink-muted tabular">
                    {area.index}
                  </span>
                  <h3 className="text-[16px] font-medium text-ink">
                    {area.title}
                  </h3>
                </div>
                <p className="pl-7 text-[14px] leading-5 text-ink-secondary">
                  {area.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Skills Section */}
      <section
        aria-labelledby="skills-heading"
        className="hairline-t py-12 space-y-6"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="skills-heading"
            className="font-mono text-[12px] leading-4 text-ink-muted tabular"
          >
            03 — Skills &amp; tools
          </h2>
          <span className="font-mono text-[12px] text-ink-muted tabular">
            {skills.length} {skills.length === 1 ? "entry" : "entries"}
          </span>
        </div>

        <SkillsLedger skills={skills} />
      </section>

      {/* Next Navigation */}
      <nav
        aria-label="About page navigation"
        className="flex flex-wrap items-center justify-between gap-4 hairline-t pt-8"
      >
        <Link
          href="/work"
          className="inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] bg-raised px-4 text-[14px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised/80"
        >
          <span>Explore projects</span>
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>

        <Link
          href="/contact"
          className="inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] bg-ink px-4 text-[14px] font-medium text-plate transition-colors duration-150 hover:bg-ink/90"
        >
          <span>Direct contact</span>
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
