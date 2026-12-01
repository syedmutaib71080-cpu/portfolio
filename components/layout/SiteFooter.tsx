import Link from "next/link";
import { Github, Instagram, MessageCircle } from "lucide-react";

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

          <span className="hidden h-3.5 w-px bg-[var(--hairline)] sm:inline-block" aria-hidden="true" />

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/919986804087"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (+91 99868 04087)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted transition-colors duration-150 hover:bg-plate hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com/muzxxb"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (@muzxxb)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted transition-colors duration-150 hover:bg-plate hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Instagram size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/syedmutaib71080-cpu/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository (syedmutaib71080-cpu/portfolio)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-ink-muted transition-colors duration-150 hover:bg-plate hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
