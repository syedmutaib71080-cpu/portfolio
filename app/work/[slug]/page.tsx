import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, ImageOff } from "lucide-react";
import {
  getPublicProjectBySlug,
  getPublicProjects,
} from "@/lib/data/cms-public";
import { getRelatedProjects } from "@/lib/data/projects";
import { LocalFitWalkthrough } from "@/components/case-study/LocalFitWalkthrough";
import { SpatialPlate } from "@/components/spatial/SpatialPlate";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPublicProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: `${project.title} — ${project.category}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.shortDescription,
      images: project.coverImage.url ? [project.coverImage.url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug);
  const accentClass =
    project.slug === "localfit"
      ? "text-positive"
      : project.slug === "tablevision-ai"
        ? "text-[#22d3ee]"
        : "text-accent";

  return (
    <article className="mx-auto max-w-[1440px] px-6 py-10 md:px-8 md:py-16">
      {/* Back navigation */}
      <div className="mb-8">
        <Link
          href="/work"
          data-cursor="view"
          className="inline-flex h-11 md:h-9 items-center gap-2 rounded-[8px] px-3 -ml-3 text-[14px] text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink"
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to work archive</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="grid grid-cols-1 gap-8 pb-10 hairline-b lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-7">
          <p className={`font-mono text-[12px] leading-4 tabular ${accentClass}`}>
            {project.isFeatured ? "01 — Featured case study" : project.category}
            {" · "}
            {project.dateLabel}
          </p>
          <h1 className="font-serif text-[48px] leading-[0.98] tracking-[-0.03em] text-ink md:text-[72px]">
            {project.title}
          </h1>
          <p className="max-w-[40rem] text-[18px] leading-7 text-ink-secondary">
            {project.detailedDescription}
          </p>
        </div>

        {/* Status & Links */}
        <div className="space-y-4 rounded-[16px] bg-plate p-5 hairline-border lg:col-span-5">
          <div className="flex items-center justify-between gap-3 hairline-b pb-3">
            <span className="font-mono text-[12px] text-ink-muted">Status</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink">
              <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>{project.status}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.links.live.url ? (
              <a
                href={project.links.live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-accent px-4 text-[13px] font-medium text-accent-ink transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>{project.links.live.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-11 md:h-9 items-center rounded-[8px] bg-raised px-4 font-mono text-[12px] text-ink-muted hairline-border">
                {project.links.live.label}: {project.links.live.placeholderNote}
              </span>
            )}

            {project.links.github.url ? (
              <a
                href={project.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 md:h-9 items-center gap-1.5 rounded-[8px] bg-raised px-4 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised/80"
              >
                <span>{project.links.github.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-11 md:h-9 items-center rounded-[8px] bg-raised px-4 font-mono text-[12px] text-ink-muted hairline-border">
                {project.links.github.label}:{" "}
                {project.links.github.placeholderNote}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Visual Walkthrough OR Cover Plate (adaptive to project data) */}
      <section aria-label={`${project.title} visuals`} className="py-10 md:py-12">
        {project.walkthrough && project.walkthrough.length > 0 ? (
          <LocalFitWalkthrough
            projectTitle={project.title}
            steps={project.walkthrough}
          />
        ) : (
          <SpatialPlate
            folio={project.category}
            label={`${project.title} — preview`}
            interactive
          >
            {project.coverImage.url ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-raised hairline-border">
                <Image
                  src={project.coverImage.url}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] max-h-[360px] w-full flex-col items-center justify-center gap-3 rounded-[10px] bg-raised p-6 text-center hairline-border">
                <ImageOff
                  size={18}
                  strokeWidth={1.5}
                  className="text-ink-muted"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-mono text-[12px] text-ink-muted">
                    {project.title}
                  </p>
                  <p className="text-[13px] text-ink-secondary">
                    {project.coverImage.note}
                  </p>
                </div>
              </div>
            )}
          </SpatialPlate>
        )}
      </section>

      {/* Adaptive Case Study Sections */}
      {project.caseStudy && (
        <section
          aria-label="Context and product decisions"
          className="grid grid-cols-1 gap-6 hairline-t py-10 md:grid-cols-12 md:py-12"
        >
          <div className="space-y-3 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border md:col-span-6">
            <p className="font-mono text-[12px] text-ink-muted tabular">
              01 — Context &amp; problem
            </p>
            <h2 className="text-[20px] font-medium text-ink">
              What {project.title} addresses
            </h2>
            <p className="max-w-[52ch] text-[15px] leading-6 text-ink-secondary">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="space-y-3 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border md:col-span-6">
            <p className="font-mono text-[12px] text-ink-muted tabular">
              02 — Approach &amp; decisions
            </p>
            <h2 className="text-[20px] font-medium text-ink">
              How it is being built
            </h2>
            <p className="max-w-[52ch] text-[15px] leading-6 text-ink-secondary">
              {project.caseStudy.approach}
            </p>
          </div>
        </section>
      )}

      {/* Technology & Challenges */}
      <section
        aria-label="Technology and challenges"
        className="grid grid-cols-1 gap-6 hairline-t py-10 md:grid-cols-12 md:py-12"
      >
        <div className="space-y-4 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border md:col-span-5">
          <p className="font-mono text-[12px] text-ink-muted tabular">
            03 — Verified technology
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((item) => (
              <span
                key={item}
                className="inline-flex h-8 items-center rounded-[6px] bg-raised px-3 font-mono text-[12px] text-ink-secondary hairline-border"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {project.caseStudy && (
          <div className="space-y-4 rounded-[12px] bg-plate/70 backdrop-blur-[4px] p-6 hairline-border md:col-span-7">
            <p className="font-mono text-[12px] text-ink-muted tabular">
              04 — Challenges &amp; honest status
            </p>
            <p className="max-w-[56ch] text-[15px] leading-6 text-ink-secondary">
              {project.caseStudy.challenges}
            </p>
            <p className="rounded-[12px] bg-plate p-4 text-[13px] leading-5 text-ink-muted hairline-border">
              {project.caseStudy.honestLimitations}
            </p>
          </div>
        )}
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section
          aria-label="Other projects"
          className="hairline-t py-10 md:py-12"
        >
          <div className="mb-4 flex items-baseline justify-between">
            <p className="font-mono text-[12px] text-ink-muted tabular">
              05 — More in archive
            </p>
            <Link
              href="/work"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/work/${item.slug}`}
                className="group flex min-h-[56px] items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-[8px] transition-colors duration-150 hover:bg-plate"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[16px] font-medium text-ink">
                    {item.title}
                  </span>
                  <span className="text-[13px] text-ink-secondary">
                    {item.category}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
