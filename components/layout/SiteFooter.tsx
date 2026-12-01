import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto w-full hairline-t bg-page/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3 text-[13px] text-ink-muted">
          <span className="font-medium text-ink">Syed Mutaib</span>
          <span aria-hidden="true">/</span>
          <span>Atelier — Software, AI &amp; digital products</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[13px] text-ink-secondary">
          <Link
            href="/work"
            className="transition-colors duration-150 hover:text-ink"
          >
            Work
          </Link>
          <Link
            href="/websites"
            className="transition-colors duration-150 hover:text-ink"
          >
            Websites
          </Link>
          <Link
            href="/about"
            className="transition-colors duration-150 hover:text-ink"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="transition-colors duration-150 hover:text-ink"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
