import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { links, site } from "@/content";
import "./globals.css";

// Self-hosted variable fonts (no Google request at build or run time).
// Inter with its optical-size axis: browsers switch to the Display cut automatically at headline sizes.
const body = localFont({ src: "./fonts/inter-latin-opsz-normal.woff2", weight: "100 900", variable: "--f-body", display: "swap" });
const dot = localFont({ src: "./fonts/doto-latin-wght-normal.woff2", weight: "100 900", variable: "--f-dot", display: "swap" });
const mono = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--f-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `${site.name} — I build software products, then I try to break them`,
    description: `${site.role} at ${site.employer} and full-stack developer. 5+ years shipping and testing production platforms in Oman.`,
    siteName: site.fullName,
  },
  twitter: { card: "summary_large_image", site: links.x.handle, creator: links.x.handle },
};

export const viewport: Viewport = { themeColor: "#050507" };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.employer },
  address: { "@type": "PostalAddress", addressLocality: "Muscat", addressCountry: "OM" },
  url: site.url,
  sameAs: [links.github.href, links.linkedin.href, links.x.href],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${dot.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
