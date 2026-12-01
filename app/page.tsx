import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getPublicHomeData, getPublicProjects } from "@/lib/data/cms-public";
import { LocalFitHeroStage } from "@/components/home/LocalFitHeroStage";

export default async function HomePage() {
  const [home, projects] = await Promise.all([
    getPublicHomeData(),
    getPublicProjects(),
  ]);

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
      status: "Showcase",
      href: "/websites",
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8">
      {/* Immersive Asymmetric Hero */}
      <section
        aria-label="Introduction and featured project"
        className="grid min-h-[calc(100svh-64px)] grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
      >
        <div className="space-y-6 lg:col-span-5">
          <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
            {home.folio}
          </p>

          <h1 className="font-serif text-[40px] leading-[1.04] tracking-[-0.025em] text-ink md:text-[58px] lg:text-[64px] lg:leading-[1.02] lg:tracking-[-0.03em]">
            {home.headline}
          </h1>

          <p className="max-w-[36rem] text-[18px] leading-[28px] text-ink-secondary">
            {home.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={home.primaryAction.href}
              className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98]"
            >
              <span>{home.primaryAction.label}</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <Link
              href={home.secondaryAction.href}
              className="inline-flex h-11 items-center rounded-[8px] bg-raised px-5 text-[14px] font-medium text-ink hairline-border transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-raised/80 active:scale-[0.98]"
            >
              {home.secondaryAction.label}
            </Link>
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

      {/* Selected Index Strip */}
      <section
        aria-labelledby="selected-index-heading"
        className="hairline-t py-12 md:py-16"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="selected-index-heading"
            className="font-mono text-[12px] leading-4 text-ink-muted tabular"
          >
            01 — Selected index
          </h2>
          <Link
            href="/work"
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
              className="group flex min-h-[60px] flex-wrap items-center justify-between gap-4 py-4 transition-colors duration-150 hover:bg-plate/70 px-2 -mx-2 rounded-[8px]"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[12px] text-ink-muted tabular">
                  {item.index}
                </span>
                <span className="text-[16px] font-medium text-ink">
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

      {/* About & Direct Contact Strip */}
      <section
        aria-label="About and direct contact"
        className="grid grid-cols-1 gap-8 hairline-t py-12 md:grid-cols-12 md:py-16"
      >
        <div className="space-y-3 md:col-span-7">
          <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
            {home.aboutTeaser.folio}
          </p>
          <h2 className="text-[20px] font-medium leading-7 text-ink">
            {home.aboutTeaser.heading}
          </h2>
          <p className="max-w-[48ch] text-[14px] leading-6 text-ink-secondary">
            {home.aboutTeaser.body}
          </p>
          <div className="pt-1">
            <Link
              href={home.aboutTeaser.href}
              className="inline-flex h-9 items-center gap-1.5 text-[14px] font-medium text-ink underline-offset-4 hover:underline"
            >
              <span>{home.aboutTeaser.ctaLabel}</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="space-y-3 md:col-span-5">
          <p className="font-mono text-[12px] leading-4 text-ink-muted tabular">
            {home.contactTeaser.folio}
          </p>
          <h2 className="text-[20px] font-medium leading-7 text-ink">
            {home.contactTeaser.heading}
          </h2>
          <p className="max-w-[40ch] text-[14px] leading-6 text-ink-secondary">
            {home.contactTeaser.body}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={home.contactTeaser.href}
              className="inline-flex h-10 items-center rounded-[8px] bg-plate px-4 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised"
            >
              {home.contactTeaser.whatsappLabel}
            </Link>
            <Link
              href={home.contactTeaser.href}
              className="inline-flex h-10 items-center rounded-[8px] bg-plate px-4 text-[13px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised"
            >
              {home.contactTeaser.instagramLabel}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
