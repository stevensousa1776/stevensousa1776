import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/siteConfig";
import ProjectsGrid from "./ProjectsGrid";

const pageUrl = `${siteUrl}/projects`;

const description =
  "Selected software projects by Steven Sousa: full-stack web applications, an AI-assisted résumé builder, data visualization, and client websites.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: {
    title: "Projects | Steven Sousa — Software Engineer",
    description,
    url: pageUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@stevensousa1776",
    title: "Projects | Steven Sousa",
    description,
    images: [{ url: `${pageUrl}/opengraph-image`, alt: "Steven Sousa's software projects" }],
  },
  alternates: { canonical: pageUrl },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        type="WebPage"
        pageName="Projects | Steven Sousa — Software Engineer"
        pageDescription={description}
        pageUrl={pageUrl}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Projects", url: pageUrl },
        ]}
      />


      <div className="pb-24">
        {/* Page hero */}
        <div className="px-4 pt-14 pb-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight animate-fade-slide-down">
            My Projects
          </h1>
          <p className="mt-3 text-muted-foreground text-base md:text-lg max-w-lg mx-auto animate-fade-slide-down">
            Selected web applications, client work, and earlier explorations.
            For production mobile, backend, and AI integration work, <Link href="/about#experience" className="underline underline-offset-4">see my experience</Link>.
          </p>
        </div>

        <ProjectsGrid />
      </div>
    </>
  );
}
