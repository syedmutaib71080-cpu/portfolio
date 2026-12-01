import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-180px)] max-w-[1440px] flex-col justify-center px-6 py-16 md:px-8">
      <div className="max-w-[36rem] space-y-6">
        <p className="font-mono text-[12px] text-ink-muted tabular">
          404 — Page not found
        </p>
        <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.02em] text-ink md:text-[52px]">
          This page does not exist
        </h1>
        <p className="text-[16px] leading-6 text-ink-secondary">
          The route you requested could not be found or is no longer published.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-[14px] font-medium text-plate transition-colors duration-150 hover:bg-ink/90"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex h-11 items-center rounded-[8px] bg-raised px-5 text-[14px] font-medium text-ink hairline-border transition-colors duration-150 hover:bg-raised/80"
          >
            Work archive
          </Link>
        </div>
      </div>
    </div>
  );
}
