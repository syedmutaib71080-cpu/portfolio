import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { getPublicHomeData, getPublicProjects } from "@/lib/data/cms-public";
import { LocalFitHeroStage } from "@/components/home/LocalFitHeroStage";

export default async function HomePage() {
  const [home, projects] = await Promise.all([
    getPublicHomeData(),
    getPublicProjects(),
  ]);

  const tableVision = projects.find((p) => p.slug === "tablevision-ai");

  const dynamicIndex = [
    ...projects.slice(0, 2).map((p, idx) => ({
      index: `0${idx + 1}`,
      title: p.title,
      category: p.isFeatured ? "Featured product" : p.category,
      status: p.status,
      href: `/work/${p.slug}`,
    })),
    {
      index: `0${Math.min(projects.length, 2) + 1}`,
      title: "Websites & experiments",
      category: "Web development",
      status: "3 demo links",
      href: "/websites",
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8">
      {/* 00 — Cinematic Asymmetric Installation Hero */}
      <section
        aria-label="Introduction"
        className="relative flex min-h-[calc(100svh-64px)] flex-col justify-between py-12 md:py-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-ink-muted tabular">
            {home.folio} · Digital architecture &amp; AI systems
          </p>
          <span className="font-mono text-[12px] text-amber-accent tabular">
            Atelier / 2026
          </span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[48px] leading-[0.96] tracking-[-0.03em] text-ink sm:text-[68px] lg:text-[92px]">
              {home.headline}
            </h1>
          </div>

          <div className="space-y-6 rounded-[12px] bg-[#060d14]/55 backdrop-blur-[4px] p-5 hairline-border lg:col-span-4">
            <p className="text-[16px] leading-7 text-ink-secondary">
              {home.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={home.primaryAction.href}
                data-cursor="explore"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98]"
              >
                <span>{home.primaryAction.label}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <Link
                href={home.secondaryAction.href}
                data-cursor="view"
                className="inline-flex h-11 items-center rounded-[8px] bg-plate px-5 text-[14px] font-medium text-ink hairline-border transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-raised active:scale-[0.98]"
              >
                {home.secondaryAction.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between hairline-t pt-6 text-[12px] text-ink-muted">
          <a
            href="#featured-localfit"
            className="inline-flex items-center gap-2 font-mono transition-colors duration-150 hover:text-ink"
          >
            <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>
          <span className="font-mono tabular">01 LocalFit · 02 TableVision AI</span>
        </div>
      </section>

      {/* 01 — Featured Spatial Experience: LocalFit */}
      <section
        id="featured-localfit"
        aria-label="Featured project: LocalFit"
        className="grid grid-cols-1 items-center gap-10 hairline-t py-16 lg:grid-cols-12 lg:gap-12 lg:py-24"
      >
        <div className="space-y-5 rounded-[12px] bg-[#060d14]/50 backdrop-blur-[4px] p-6 hairline-border lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-positive" aria-hidden="true" />
            <span className="font-mono text-[12px] text-positive tabular">
              01 — Featured product
            </span>
          </div>

          <h2 className="font-serif text-[42px] leading-[1.02] tracking-[-0.025em] text-ink md:text-[56px]">
            LocalFit
          </h2>

          <p className="max-w-[36rem] text-[16px] leading-7 text-ink-secondary">
            AI-powered health and fitness platform designed for people in
            Coastal Uttara Kannada — bringing regional food awareness, AI food
            scanning, and unified tracking together.
          </p>

          <p className="font-mono text-[12px] text-ink-muted">
            Status: Publicly deployed for testing
          </p>

          <div className="pt-1">
            <a
              href="https://localfit-qg9g.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-plate px-4 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised"
            >
              <span>Live demo</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LocalFitHeroStage
            title={home.localFitStage.title}
            subtitle={home.localFitStage.subtitle}
            layers={home.localFitStage.layers}
            caseStudyHref={home.primaryAction.href}
          />
        </div>
      </section>

      {/* 02 — Opposing Asymmetric Showcase: TableVision AI */}
      {tableVision && (
        <section
          aria-label="TableVision AI prototype"
          className="grid grid-cols-1 items-center gap-10 hairline-t py-16 lg:grid-cols-12 lg:gap-12 lg:py-24"
        >
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Link
              href="/work/tablevision-ai"
              data-cursor="view"
              className="group block overflow-hidden rounded-[12px] bg-plate p-4 hairline-border transition-colors duration-200 hover:border-[rgba(34,211,238,0.35)]"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[12px] text-ink-muted">
                <span className="text-[#22d3ee]">02 / Computer Vision</span>
                <span>Live CCTV monitoring</span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-page hairline-border">
                <Image
                  src="/images/tablevision-ai/03-live-cctv.webp"
                  alt="TableVision AI live CCTV monitoring"
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                />
              </div>
            </Link>
          </div>

          <div className="order-1 space-y-5 rounded-[12px] bg-[#060d14]/50 backdrop-blur-[4px] p-6 hairline-border lg:order-2 lg:col-span-5">
            <span className="font-mono text-[12px] text-[#22d3ee] tabular">
              02 — AI &amp; Computer Vision
            </span>

            <h2 className="font-serif text-[40px] leading-[1.04] tracking-[-0.02em] text-ink md:text-[52px]">
              {tableVision.title}
            </h2>

            <p className="max-w-[36rem] text-[16px] leading-7 text-ink-secondary">
              {tableVision.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {tableVision.techStack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-[4px] bg-raised px-2.5 py-1 font-mono text-[12px] text-ink-secondary hairline-border"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/work/tablevision-ai"
                data-cursor="explore"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-plate px-5 text-[14px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised"
              >
                <span>Inspect TableVision AI</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              {tableVision.links.live.url && (
                <a
                  href={tableVision.links.live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-raised px-4 text-[13px] font-medium text-ink-secondary hairline-border transition-colors duration-150 hover:text-ink"
                >
                  <span>Live demo</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 03 — Selected Index Strip */}
      <section
        aria-labelledby="selected-index-heading"
        className="hairline-t py-14 md:py-16"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="selected-index-heading"
            className="font-mono text-[12px] leading-4 text-ink-muted tabular"
          >
            03 — Selected index
          </h2>
          <Link
            href="/work"
            data-cursor="view"
            className="text-[13px] font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            All projects
          </Link>
        </div>

        <div className="divide-y divide-[var(--hairline)] hairline-t hairline-b">
          {dynamicIndex.map((item) => (
            <Link
              key={item.index}
              href={item.href}
              data-cursor="open"
              className="group flex min-h-[60px] flex-wrap items-center justify-between gap-4 py-4 px-3 -mx-3 rounded-[8px] transition-colors duration-150 hover:bg-plate/80"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[12px] text-amber-accent tabular">
                  {item.index}
                </span>
                <span className="text-[17px] font-medium text-ink">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-4 text-[13px] text-ink-secondary">
                <span>{item.category}</span>
                <span className="font-mono text-[12px] text-ink-muted">
                  {item.status}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
