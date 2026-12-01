import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AtelierWorldBackground } from "@/components/spatial/AtelierWorldBackground";
import { AtelierCursor } from "@/components/ui/AtelierCursor";
import { getPublicSiteUrl } from "@/lib/site-url";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Syed Mutaib — Software, AI & Digital Products",
    template: "%s — Syed Mutaib",
  },
  description:
    "Personal portfolio of Syed Mutaib: exploring AI, software engineering, and digital product creation.",
  openGraph: {
    type: "website",
    siteName: "Syed Mutaib",
    title: "Syed Mutaib — Software, AI & Digital Products",
    description:
      "Personal portfolio of Syed Mutaib: exploring AI, software engineering, and digital product creation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Mutaib — Software, AI & Digital Products",
    description:
      "Personal portfolio of Syed Mutaib: exploring AI, software engineering, and digital product creation.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Syed Mutaib",
    url: siteUrl,
    description:
      "Developer interested in artificial intelligence, software engineering, and building practical digital products.",
  };

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-page text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <AtelierWorldBackground />
          <AtelierCursor />
          <SiteHeader />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
